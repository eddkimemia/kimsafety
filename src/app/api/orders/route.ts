import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { getUserFromToken } from '@/lib/auth';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mine = searchParams.get('mine');

  if (mine === 'true') {
    const auth = req.headers.get('authorization');
    const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
    const user = await getUserFromToken(token);
    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }
    const orders = await db.order.findMany({
      where: { userId: user.id },
      include: { items: { select: { productName: true, quantity: true, price: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ orders });
  }

  return NextResponse.json({ orders: [] });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, customerName, customerEmail, customerPhone, deliveryAddress, county, city, notes, paymentMethod, deliveryDate, insurance } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    const auth = request.headers.get('authorization');
    const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
    const user = await getUserFromToken(token);

    const subtotal = items.reduce((sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal >= 2000 ? 0 : 250;
    const total = subtotal + deliveryFee;

    const lastOrder = await db.order.findFirst({ orderBy: { createdAt: 'desc' }, select: { orderNumber: true } });
    const lastNum = lastOrder ? parseInt(lastOrder.orderNumber.replace('AFY-', ''), 10) : 0;
    const orderNumber = `AFY-${String(lastNum + 1).padStart(5, '0')}`;

    for (const item of items) {
      const product = await db.product.findUnique({ where: { id: item.productId }, select: { inStock: true, stockCount: true } });
      if (!product) return NextResponse.json({ error: `Product ${item.productName} not found` }, { status: 400 });
      if (!product.inStock || product.stockCount < item.quantity) {
        return NextResponse.json({ error: `${item.productName} is out of stock or insufficient quantity` }, { status: 400 });
      }
    }

    const order = await db.order.create({
      data: {
        orderNumber,
        customerName,
        customerEmail,
        customerPhone,
        deliveryAddress,
        county,
        city,
        notes,
        subtotal,
        deliveryFee,
        total,
        paymentMethod: paymentMethod || 'mpesa',
        status: 'confirmed',
        deliveryDate,
        insurance,
        userId: user?.id || null,
        items: {
          create: items.map((item: { productId: string; productName: string; productImage?: string; price: number; quantity: number }) => ({
            productId: item.productId,
            productName: item.productName,
            productImage: item.productImage,
            price: item.price,
            quantity: item.quantity,
          })),
        },
      },
      include: { items: true },
    });

    for (const item of items) {
      await db.product.update({
        where: { id: item.productId },
        data: { stockCount: { decrement: item.quantity }, inStock: true },
      });
      const updated = await db.product.findUnique({ where: { id: item.productId }, select: { stockCount: true } });
      if (updated && updated.stockCount <= 0) {
        await db.product.update({ where: { id: item.productId }, data: { inStock: false } });
      }
    }

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

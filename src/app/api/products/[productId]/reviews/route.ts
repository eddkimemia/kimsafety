import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

export async function GET(request: NextRequest, { params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  const reviews = await db.review.findMany({
    where: { productId },
    include: { user: { select: { id: true, name: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ reviews });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  const user = await getUserFromToken(token);
  if (!user) return NextResponse.json({ error: 'Sign in required' }, { status: 401 });

  const body = await request.json();
  const { rating, comment, orderId } = body;

  if (!rating || rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
  }

  const existing = await db.review.findUnique({
    where: { userId_productId: { userId: user.id, productId } },
  });
  if (existing) return NextResponse.json({ error: 'You already reviewed this product' }, { status: 400 });

  if (orderId) {
    const order = await db.order.findUnique({ where: { id: orderId } });
    if (!order || order.userId !== user.id) return NextResponse.json({ error: 'Invalid order' }, { status: 400 });
    const hasItem = await db.orderItem.findFirst({ where: { orderId, productId } });
    if (!hasItem) return NextResponse.json({ error: 'You have not purchased this product' }, { status: 400 });
  }

  const review = await db.review.create({
    data: { rating, comment, userId: user.id, productId, orderId },
    include: { user: { select: { id: true, name: true } } },
  });

  const agg = await db.review.aggregate({ where: { productId }, _avg: { rating: true }, _count: true });
  await db.product.update({
    where: { id: productId },
    data: { rating: agg._avg.rating || 0, reviewCount: agg._count },
  });

  return NextResponse.json({ review }, { status: 201 });
}

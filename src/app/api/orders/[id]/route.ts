import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const auth = request.headers.get('authorization');
  const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
  const user = await getUserFromToken(token);
  if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const order = await db.order.findUnique({
    where: { id },
    include: { items: true },
  });
  if (!order) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (order.userId !== user.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

  return NextResponse.json({ order });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const auth = request.headers.get('authorization');
  const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
  const user = await getUserFromToken(token);
  if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const order = await db.order.findUnique({ where: { id }, select: { userId: true, status: true } });
  if (!order) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (order.userId !== user.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

  const body = await request.json();
  if (body.status === 'cancelled' && order.status === 'confirmed') {
    const updated = await db.order.update({ where: { id }, data: { status: 'cancelled' } });
    return NextResponse.json({ order: updated });
  }
  return NextResponse.json({ error: 'Cannot cancel this order' }, { status: 400 });
}

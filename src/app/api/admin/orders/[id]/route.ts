import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  const order = await db.order.findUnique({
    where: { id },
    include: { items: true, user: { select: { id: true, name: true, email: true, phone: true } } },
  });
  if (!order) return adminResponse({ error: 'Not found' }, 404);
  return adminResponse({ order });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  try {
    const { status } = await request.json();
    const order = await db.order.update({ where: { id }, data: { status } });
    return adminResponse({ order });
  } catch (error) {
    return adminResponse({ error: String(error) }, 400);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  await db.orderItem.deleteMany({ where: { orderId: id } });
  await db.order.delete({ where: { id } });
  return adminResponse({ success: true });
}

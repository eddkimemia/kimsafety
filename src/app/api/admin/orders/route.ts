import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '50');
  const skip = (page - 1) * limit;
  const where = status && status !== 'all' ? { status } : {};
  const [orders, total] = await Promise.all([
    db.order.findMany({
      where, skip, take: limit, orderBy: { createdAt: 'desc' },
      include: { items: true, user: { select: { id: true, name: true, email: true } } },
    }),
    db.order.count({ where }),
  ]);
  return adminResponse({ orders, total, page, totalPages: Math.ceil(total / limit) });
}

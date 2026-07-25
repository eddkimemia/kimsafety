import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const users = await db.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true, _count: { select: { orders: true } } },
  });
  return adminResponse({ users });
}

export async function PUT(request: NextRequest) {
  const admin = await getAdminUser(request);
  if (!admin) return adminResponse({ error: 'Unauthorized' }, 401);
  try {
    const { userId, role } = await request.json();
    if (!['customer', 'admin'].includes(role)) return adminResponse({ error: 'Invalid role' }, 400);
    if (userId === admin.id && role !== 'admin') return adminResponse({ error: 'Cannot demote yourself' }, 400);
    const user = await db.user.update({ where: { id: userId }, data: { role } });
    return adminResponse({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    return adminResponse({ error: String(error) }, 400);
  }
}

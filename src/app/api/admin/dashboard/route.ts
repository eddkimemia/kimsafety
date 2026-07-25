import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);

  const [totalProducts, totalOrders, totalUsers, totalPrescriptions, recentOrders] = await Promise.all([
    db.product.count(),
    db.order.count(),
    db.user.count(),
    db.prescription.count(),
    db.order.findMany({ orderBy: { createdAt: 'desc' }, take: 5, select: { id: true, orderNumber: true, customerName: true, total: true, status: true, createdAt: true } }),
  ]);

  const revenueResult = await db.order.aggregate({ where: { status: { not: 'cancelled' } }, _sum: { total: true } });
  const totalRevenue = revenueResult._sum.total || 0;
  const pendingOrders = await db.order.count({ where: { status: 'pending' } });
  const pendingPrescriptions = await db.prescription.count({ where: { status: 'pending' } });

  return adminResponse({
    totalProducts, totalOrders, totalUsers, totalPrescriptions, totalRevenue,
    pendingOrders, pendingPrescriptions, recentOrders,
  });
}

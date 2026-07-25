import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);

  const reviews = await db.review.findMany({
    orderBy: { createdAt: 'desc' },
    include: { user: { select: { id: true, name: true, email: true } }, product: { select: { id: true, name: true, slug: true } } },
  });
  return adminResponse({ reviews });
}

export async function DELETE(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);

  const { id } = await request.json();
  if (!id) return adminResponse({ error: 'Review ID required' }, 400);

  const review = await db.review.findUnique({ where: { id }, select: { productId: true } });
  if (!review) return adminResponse({ error: 'Not found' }, 404);

  await db.review.delete({ where: { id } });

  const agg = await db.review.aggregate({ where: { productId: review.productId }, _avg: { rating: true }, _count: true });
  await db.product.update({
    where: { id: review.productId },
    data: { rating: agg._avg.rating || 0, reviewCount: agg._count },
  });

  return adminResponse({ success: true });
}

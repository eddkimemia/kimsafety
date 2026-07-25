import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q')?.trim();
  if (!q || q.length < 2) return NextResponse.json({ suggestions: [], trending: [] });

  const [products, trending] = await Promise.all([
    db.product.findMany({
      where: {
        OR: [
          { name: { contains: q } },
          { brand: { contains: q } },
          { activeIngredients: { contains: q } },
          { tags: { contains: q } },
        ],
        inStock: true,
      },
      select: { id: true, name: true, slug: true, price: true, image: true, brand: true },
      take: 6,
    }),
    db.product.findMany({
      where: { inStock: true, isBestseller: true },
      select: { name: true },
      take: 5,
      orderBy: { reviewCount: 'desc' },
    }),
  ]);

  return NextResponse.json({
    suggestions: products,
    trending: trending.map((t) => t.name),
  });
}

import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const slug = searchParams.get('slug');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const bestseller = searchParams.get('bestseller');
    const newArrival = searchParams.get('newArrival');
    const sortBy = searchParams.get('sortBy') || 'relevance';
    const inStockOnly = searchParams.get('inStockOnly') === 'true';
    const prescriptionOnly = searchParams.get('prescriptionOnly') === 'true';
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');

    const where: Record<string, unknown> = {
      AND: [] as Record<string, unknown>[],
    };

    if (slug) {
      (where.AND as Record<string, unknown>[]).push({ slug });
    }
    if (category) {
      (where.AND as Record<string, unknown>[]).push({ category: { slug: category } });
    }
    if (search) {
      (where.AND as Record<string, unknown>[]).push({
        OR: [
          { name: { contains: search } },
          { description: { contains: search } },
          { manufacturer: { contains: search } },
          { brand: { contains: search } },
          { activeIngredients: { contains: search } },
          { tags: { contains: search } },
        ],
      });
    }
    if (featured === 'true') {
      (where.AND as Record<string, unknown>[]).push({ isFeatured: true });
    }
    if (bestseller === 'true') {
      (where.AND as Record<string, unknown>[]).push({ isBestseller: true });
    }
    if (newArrival === 'true') {
      (where.AND as Record<string, unknown>[]).push({ isNewArrival: true });
    }
    if (inStockOnly) {
      (where.AND as Record<string, unknown>[]).push({ inStock: true });
    }
    if (prescriptionOnly) {
      (where.AND as Record<string, unknown>[]).push({ requiresPrescription: true });
    }
    if (minPrice) {
      (where.AND as Record<string, unknown>[]).push({ price: { gte: parseFloat(minPrice) } });
    }
    if (maxPrice) {
      (where.AND as Record<string, unknown>[]).push({ price: { lte: parseFloat(maxPrice) } });
    }

    // Clean up empty AND
    if ((where.AND as Record<string, unknown>[]).length === 0) {
      delete where.AND;
    }

    // Determine sort
    let orderBy: Record<string, string> = { createdAt: 'desc' };
    switch (sortBy) {
      case 'price-asc':
        orderBy = { price: 'asc' };
        break;
      case 'price-desc':
        orderBy = { price: 'desc' };
        break;
      case 'rating':
        orderBy = { rating: 'desc' };
        break;
      case 'newest':
        orderBy = { createdAt: 'desc' };
        break;
      default:
        orderBy = { createdAt: 'desc' };
    }

    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: { category: true },
        orderBy,
        take: limit,
        skip: offset,
      }),
      db.product.count({ where }),
    ]);

    return NextResponse.json({
      products,
      total,
      limit,
      offset,
      hasMore: offset + limit < total,
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}
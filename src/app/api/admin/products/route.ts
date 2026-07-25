import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '50');
  const search = searchParams.get('search') || '';
  const skip = (page - 1) * limit;
  const where = search ? {
    OR: [
      { name: { contains: search } },
      { brand: { contains: search } },
    ],
  } : {};
  const [products, total] = await Promise.all([
    db.product.findMany({
      where, skip, take: limit, orderBy: { createdAt: 'desc' },
      include: { category: true },
    }),
    db.product.count({ where }),
  ]);
  return adminResponse({ products, total, page, totalPages: Math.ceil(total / limit) });
}

export async function POST(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  try {
    const data = await request.json();
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const product = await db.product.create({
      data: {
        name: data.name, slug, description: data.description, shortDescription: data.shortDescription,
        howToUse: data.howToUse, ingredients: data.ingredients,
        price: parseFloat(data.price), originalPrice: data.originalPrice ? parseFloat(data.originalPrice) : null,
        image: data.image, images: data.images, categoryId: data.categoryId,
        manufacturer: data.manufacturer, brand: data.brand,
        dosageForm: data.dosageForm, packSize: data.packSize,
        activeIngredients: data.activeIngredients,
        requiresPrescription: data.requiresPrescription || false,
        inStock: data.inStock !== false, stockCount: parseInt(data.stockCount || '50'),
        rating: parseFloat(data.rating || '0'), reviewCount: parseInt(data.reviewCount || '0'),
        isFeatured: data.isFeatured || false, isBestseller: data.isBestseller || false,
        isNewArrival: data.isNewArrival || false, discount: data.discount ? parseFloat(data.discount) : null,
        tags: data.tags,
      },
    });
    return adminResponse({ product }, 201);
  } catch (error) {
    return adminResponse({ error: String(error) }, 400);
  }
}

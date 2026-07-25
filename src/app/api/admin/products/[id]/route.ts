import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  const product = await db.product.findUnique({ where: { id }, include: { category: true } });
  if (!product) return adminResponse({ error: 'Not found' }, 404);
  return adminResponse({ product });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  try {
    const data = await request.json();
    const slug = data.slug || data.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const product = await db.product.update({
      where: { id },
      data: {
        name: data.name, slug, description: data.description, shortDescription: data.shortDescription,
        howToUse: data.howToUse, ingredients: data.ingredients,
        price: data.price !== undefined ? parseFloat(data.price) : undefined,
        originalPrice: data.originalPrice !== undefined ? (data.originalPrice ? parseFloat(data.originalPrice) : null) : undefined,
        image: data.image, images: data.images, categoryId: data.categoryId,
        manufacturer: data.manufacturer, brand: data.brand,
        dosageForm: data.dosageForm, packSize: data.packSize,
        activeIngredients: data.activeIngredients,
        requiresPrescription: data.requiresPrescription,
        inStock: data.inStock, stockCount: data.stockCount !== undefined ? parseInt(data.stockCount) : undefined,
        isFeatured: data.isFeatured, isBestseller: data.isBestseller, isNewArrival: data.isNewArrival,
        discount: data.discount !== undefined ? (data.discount ? parseFloat(data.discount) : null) : undefined,
        tags: data.tags,
      },
    });
    return adminResponse({ product });
  } catch (error) {
    return adminResponse({ error: String(error) }, 400);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  await db.product.delete({ where: { id } });
  return adminResponse({ success: true });
}

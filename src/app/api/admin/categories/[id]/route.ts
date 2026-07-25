import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  const category = await db.category.findUnique({ where: { id } });
  if (!category) return adminResponse({ error: 'Not found' }, 404);
  return adminResponse({ category });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  try {
    const data = await request.json();
    const slug = data.slug || data.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const category = await db.category.update({
      where: { id },
      data: { name: data.name, slug, description: data.description, icon: data.icon, image: data.image, sortOrder: data.sortOrder !== undefined ? parseInt(data.sortOrder) : undefined, isActive: data.isActive },
    });
    return adminResponse({ category });
  } catch (error) {
    return adminResponse({ error: String(error) }, 400);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  const count = await db.product.count({ where: { categoryId: id } });
  if (count > 0) return adminResponse({ error: `Cannot delete: ${count} products in this category` }, 400);
  await db.category.delete({ where: { id } });
  return adminResponse({ success: true });
}

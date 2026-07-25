import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const categories = await db.category.findMany({ orderBy: { sortOrder: 'asc' } });
  return adminResponse({ categories });
}

export async function POST(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  try {
    const data = await request.json();
    const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const category = await db.category.create({
      data: { name: data.name, slug, description: data.description, icon: data.icon, image: data.image, sortOrder: parseInt(data.sortOrder || '0'), isActive: data.isActive !== false },
    });
    return adminResponse({ category }, 201);
  } catch (error) {
    return adminResponse({ error: String(error) }, 400);
  }
}

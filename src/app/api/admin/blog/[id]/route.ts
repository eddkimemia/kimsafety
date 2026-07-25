import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  const post = await db.blog.findUnique({ where: { id } });
  if (!post) return adminResponse({ error: 'Not found' }, 404);
  return adminResponse({ post });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  try {
    const data = await request.json();
    const slug = data.slug || data.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const post = await db.blog.update({
      where: { id },
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt || null,
        content: data.content,
        image: data.image || null,
        category: data.category || null,
        published: data.published ?? false,
      },
    });
    return adminResponse({ post });
  } catch (error) {
    return adminResponse({ error: String(error) }, 400);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const { id } = await params;
  await db.blog.delete({ where: { id } });
  return adminResponse({ success: true });
}

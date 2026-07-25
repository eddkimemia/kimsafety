import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { getAdminUser, adminResponse } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  const prescriptions = await db.prescription.findMany({ orderBy: { createdAt: 'desc' } });
  return adminResponse({ prescriptions });
}

export async function PUT(request: NextRequest) {
  const user = await getAdminUser(request);
  if (!user) return adminResponse({ error: 'Unauthorized' }, 401);
  try {
    const { id, status } = await request.json();
    if (!['pending', 'approved', 'rejected'].includes(status)) return adminResponse({ error: 'Invalid status' }, 400);
    const prescription = await db.prescription.update({ where: { id }, data: { status } });
    return adminResponse({ prescription });
  } catch (error) {
    return adminResponse({ error: String(error) }, 400);
  }
}

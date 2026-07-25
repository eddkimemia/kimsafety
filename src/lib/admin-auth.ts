import { jwtVerify, SignJWT } from 'jose';
import { NextRequest } from 'next/server';

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'kimsafety-admin-secret-key-change-in-prod');

export async function createAdminToken(userId: string) {
  return new SignJWT({ sub: userId, role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h')
    .sign(SECRET);
}

export async function getAdminUser(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '') || 
    request.cookies.get('admin-token')?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, SECRET);
    if (payload.role !== 'admin') return null;
    const { db } = await import('@/lib/db');
    const user = await db.user.findUnique({ where: { id: payload.sub as string } });
    if (!user || user.role !== 'admin') return null;
    return { id: user.id, name: user.name, email: user.email, role: user.role };
  } catch {
    return null;
  }
}

export function adminResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

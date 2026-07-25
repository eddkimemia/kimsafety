import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, token, password } = await request.json();
    if (!email || !token || !password) return NextResponse.json({ error: 'All fields required' }, { status: 400 });

    const user = await db.user.findUnique({ where: { email } });
    if (!user || user.resetToken !== token || !user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
      return NextResponse.json({ error: 'Invalid or expired reset link' }, { status: 400 });
    }

    const hashed = await hashPassword(password);
    await db.user.update({ where: { id: user.id }, data: { password: hashed, resetToken: null, resetTokenExpiry: null } });

    return NextResponse.json({ success: true, message: 'Password updated. You can now sign in.' });
  } catch {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}

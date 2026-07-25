import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { randomBytes } from 'crypto';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });

    const user = await db.user.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ error: 'If that email exists, a reset link has been sent' });

    const resetToken = randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

    await db.user.update({ where: { id: user.id }, data: { resetToken, resetTokenExpiry } });

    const resetUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}`;
    console.log(`Password reset link for ${email}: ${resetUrl}`);

    return NextResponse.json({ success: true, message: 'If that email exists, a reset link has been sent' });
  } catch {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}

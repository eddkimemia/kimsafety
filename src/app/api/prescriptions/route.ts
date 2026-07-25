import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const auth = req.headers.get('authorization');
    const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
    const user = await getUserFromToken(token);

    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const notes = formData.get('notes') as string || '';

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = `rx-${Date.now()}-${file.name}`;
    const filepath = `public/uploads/prescriptions/${filename}`;

    const fs = require('fs');
    const path = require('path');
    const dir = path.dirname(filepath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filepath, buffer);

    return NextResponse.json({
      success: true,
      filename,
      message: 'Prescription uploaded. Our pharmacists will review it shortly.',
      ...(user ? { userId: user.id } : {}),
    });
  } catch (err) {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}

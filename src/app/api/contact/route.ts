import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { name, email, message } = await request.json();
  if (!name || !email || !message) {
    return NextResponse.json({ error: 'All fields required' }, { status: 400 });
  }
  console.log(`Contact form submission from ${name} (${email}): ${message}`);
  return NextResponse.json({ success: true });
}

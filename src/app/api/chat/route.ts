
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { message } = await request.json();

  // Simple echo bot logic
  const reply = `You said: "${message}"`;

  return NextResponse.json({ reply });
}

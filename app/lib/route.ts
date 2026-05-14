// app/api/db-test/route.ts
import { NextResponse } from 'next/server';
import { connect } from '@/app/lib/db';

export async function GET() {
  try {
    const pool = await connect();
    await pool.connect(); // убедиться, что соединение реально установлено

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('DB test error:', error);
    return NextResponse.json(
      { ok: false, error: String(error) },
      { status: 500 },
    );
  }
}
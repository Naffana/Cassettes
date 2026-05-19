import { NextRequest, NextResponse } from 'next/server';
import { connect, sql } from '@/app/lib/db'; // твой mssql helper
import { CassetteKind, getCassetteTypeName} from './definitions';

function makeSafeFileName(base: string) {
  return base
    .replace(/[\\/:*?"<>|]/g, '_') // запрещённые для Windows символы
    .replace(/\s+/g, '_');         // пробелы -> _
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
     const type = searchParams.get('type') as CassetteKind | null// например, slim / wide / etc.

    if (!type) {
      return new NextResponse('Ошибка типа кассет', { status: 400 });
    }

    const pool = await connect();
    const result = await pool
      .request()
      .input('type', sql.NVarChar, type)
      .query(`
        SELECT Id, diagX, sizeY, name, fence, press, strut
        FROM Cassettes
        WHERE type = @type
        ORDER BY Id
      `);

    const rows = result.recordset;

    if (!rows.length) {
      return new NextResponse('Ошибка запроса к базе данных!', {
        status: 404,
      });
    }

    const lines = rows.map((row) =>
      [
        row.diagX,
        row.sizeY,
        row.name,
        row.fence,
        row.press,
        row.strut,
      ]
        .map((v) => (v == null ? '' : String(v)))
        .join(' '),
    );

    const text = lines.join('\r\n'); 

    const encoder = new TextEncoder();
    const bytes = encoder.encode(text);

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  } catch (err) {
    console.error('Ошибка экспорта:', err);
    return new NextResponse('Серверная ошибка', { status: 500 });
  }
}
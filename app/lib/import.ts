'use server';

import { connect, sql } from './db';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const RowSchema = z.object({
  diagX: z.coerce.number().min(0),
  sizeY: z.coerce.number().int().min(0),
  name: z.string(),
  fence: z.string(),
  press: z.string(),
  strut: z.union([
    z.string(),
    z.literal('устанавливает наладчик'),
  ]),
});

export type ImportResult = {
  inserted: number;
  failed: number;
  duplicates: number;
  errors: string[];
};

export async function importCassettesFromTxt(
  prevState: ImportResult,
  formData: FormData
): Promise<ImportResult> {
  const file = formData.get('file') as File | null;
  const cassetteType = formData.get('type');

  if (!file) {
    return { inserted: 0, duplicates: 0, failed: 0, errors: ['Файл не передан'] };
  }

  if (!cassetteType || typeof cassetteType !== 'string') {
    return { inserted: 0, duplicates: 0, failed: 0, errors: ['Тип кассеты не указан'] };
  }

  const text = await file.text();

  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length === 0) {
    return { inserted: 0, failed: 0, duplicates: 0, errors: ['Файл пустой'] };
  }

  const pool = await connect();
  let inserted = 0;
  let failed = 0;
  let duplicates = 0;
  const errors: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    const parts = line.split(/\s+/);

    if (parts.length < 6) {
      failed++;
      errors.push(`Строка ${i + 1}: ожидалось 6 полей, получили ${parts.length}`);
      continue;
    }

    const [diagX, sizeY, name, fence, press, ...rest] = parts;

    const rawStrut = rest.join(' '); // склеиваем обратно

    const raw = {
      diagX,
      sizeY,
      name,
      fence,
      press,
      strut: rawStrut,
    };

    const parsed = RowSchema.safeParse(raw);
    if (!parsed.success) {
      failed++;
      errors.push(`Строка ${i + 1}: ${parsed.error.errors.map((e) => e.message).join(', ')}`);
      continue;
    }

    const data = parsed.data;

    try {
      const result = await pool
        .request()
        .input('type', sql.NVarChar, cassetteType)  
        .input('diagX', sql.Float, data.diagX)
        .input('sizeY', sql.Int, data.sizeY)
        .input('name', sql.NVarChar, data.name)
        .input('fence', sql.NVarChar, data.fence)
        .input('press', sql.NVarChar, data.press)
        .input('strut', sql.NVarChar, String(data.strut))
        .query(`
          INSERT INTO Cassettes (type, diagX, sizeY, name, fence, press, strut)
          select @type, @diagX, @sizeY, @name, @fence, @press, @strut
          WHERE NOT EXISTS (
          SELECT 1 FROM Cassettes
          WHERE type = @type
            AND diagX = @diagX
            AND sizeY = @sizeY
            AND name = @name
            AND fence = @fence
            AND press = @press
            AND strut = @strut
          )
        `);

    const affected = result.rowsAffected[0] ?? 0;
      if (affected === 1) {
        inserted++;
      } else {
        duplicates++;
      }
    } catch (err: any) {
      failed++;
      errors.push(`Строка ${i + 1}: ошибка БД (${err.message})`);
    }
  }

  revalidatePath(`/db/${cassetteType}`);

  return { inserted, failed, errors, duplicates };
}

'use server'
import { revalidatePath } from "next/cache";
import { connect, sql } from "./db";
import { CassetteKind, CassettesType } from "./definitions";
import { number, z } from 'zod';
import { redirect } from "next/navigation";
import { findCassetteWithoutSize, findCassetteWithSize } from "./data";

const FormSchema = z.object({
  id: z.string(),
  type: z.string(),
  diagX: z.coerce.number().min(0),
  sizeY: z.coerce.number().int().min(0),
  name: z.string(),
  fence: z.string(),
  press: z.string(),
  strut: z.union([
    z.string(), 
    z.literal('устанавливает наладчик') 
   ]), 
});

export type State = {
  errors?: {
    type?: string[];
    diagX?: string[];
    sizeY?: string[];
    name?: string[];
    fence?: string[];
    press?: string[];
    strut?: string[];
  };
  message?: string | null;
};

export async function deleteCassette(id: string) {
  const pool = await connect();
  await pool.request().input('Id', sql.VarChar, id).query<CassettesType>(
    `DELETE FROM Cassettes WHERE id = @id`)
  revalidatePath('/db/slim');
}

const CreateCassettes = FormSchema.omit({ id: true});
const UpdateCassettes = FormSchema.omit({ id: true});


export async function createCassettes(prevState: State, formData: FormData) {
  const validatedFields = CreateCassettes.safeParse({
    type: formData.get('type'),
    diagX: formData.get('diagX'),
    sizeY: formData.get('sizeY'),
    name: formData.get('name'),
    fence: formData.get('fence'),
    press: formData.get('press'),
    strut: formData.get('strut'),
  });

if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Проверьте поля заполнения!',
    };
  }

const { type, diagX, sizeY, name, fence, press, strut } = validatedFields.data;
const pool = await connect();

const dupCheck = await pool
    .request()
    .input('type', sql.NVarChar, type)
    .input('diagX', sql.Float, diagX)
    .input('sizeY', sql.Int, sizeY)
    .input('name', sql.NVarChar, name)
    .input('fence', sql.NVarChar, fence)
    .input('press', sql.NVarChar, press)
    .input('strut', sql.NVarChar, String(strut))
    .query(`
      SELECT TOP 1 id
      FROM Cassettes
      WHERE type  = @type
        AND diagX = @diagX
        AND sizeY = @sizeY
        AND name  = @name
        AND fence = @fence
        AND press = @press
        AND strut = @strut
    `);

  if (dupCheck.recordset.length > 0) {
    // Дубль — не редиректим, а отдаём ошибку в state
    return {
      errors: {},
      message: 'Такая кассета уже существует. Измените параметры и попробуйте снова.',
    };
  }
 
try{
 await pool.request()
 .input('type', sql.NVarChar, type)
 .input('diagX', sql.Float, diagX)
 .input('sizeY', sql.Int, sizeY)
 .input('name', sql.NVarChar, name)
 .input('fence', sql.NVarChar, fence)
 .input('press', sql.NVarChar, press)
 .input('strut', sql.NVarChar, strut)
 .query<CassettesType[]>(`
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
    `)
}
 catch(error){
  console.error(error);
  return{message: 'Database Error: Failed to Create Invoice.'}
 }

    revalidatePath(`/db/${type}`);
    redirect(`/db/${type}`);
    
}

export async function updateCassettes(id: string, prevState: State, formData: FormData) {
  const validatedFields = UpdateCassettes.safeParse({
    type: formData.get('type'),
    diagX: formData.get('diagX'),
    sizeY: formData.get('sizeY'),
    name: formData.get('name'),
    fence: formData.get('fence'),
    press: formData.get('press'),
    strut: formData.get('strut'),
  });

if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Ошибка обновления данных',
    };
  }
 const { type, diagX, sizeY, name, fence, press, strut } = validatedFields.data;

const pool = await connect();

const dupCheck = await pool
    .request()
    .input('type', sql.NVarChar, type)
    .input('diagX', sql.Float, diagX)
    .input('sizeY', sql.Int, sizeY)
    .input('name', sql.NVarChar, name)
    .input('fence', sql.NVarChar, fence)
    .input('press', sql.NVarChar, press)
    .input('strut', sql.NVarChar, strut)
    .query(`
      SELECT TOP 1 id
      FROM Cassettes
      WHERE type  = @type
        AND diagX = @diagX
        AND sizeY = @sizeY
        AND name  = @name
        AND fence = @fence
        AND press = @press
        AND strut = @strut
    `);

  if (dupCheck.recordset.length > 0) {
    console.log("Запись уже существует");
    return {
      errors: {},
      message: 'Такая запись уже существует. Введите другие параметры и попробуйте снова.',
    };
  }

  try{
  await pool.request()
  .input('Id', sql.VarChar, id)
  .input('type', sql.NVarChar, type)
  .input('diagX', sql.Float, diagX)
  .input('sizeY', sql.Int, sizeY)
  .input('name', sql.NVarChar, name)
  .input('fence', sql.NVarChar, fence)
  .input('press', sql.NVarChar, press)
  .input('strut', sql.NVarChar, strut)
  .query<CassettesType[]>(`
    UPDATE Cassettes
    SET type = @type, diagX = @diagX, sizeY = @sizeY, name = @name, fence = @fence, press = @press, strut = @strut
    WHERE id = @id
  `)
  }
  catch(error){
    console.error(error);
    return {message: 'Ошибка базы данных'}
  }
 
 
  revalidatePath(`/db/${type}`);
  redirect(`/db/${type}`);
}




export type RangeResult = {
  Xmin: number;
  Xmax: number;
};

export type CassetteMatch ={
  range: RangeResult;
  cassettes: CassettesType[];
  message: string | null;
}
  

export async function findCassettesForRange(
  type: CassetteKind,
  range: RangeResult,
  size: number | null,
): Promise<CassetteMatch> {
  const { Xmin, Xmax } = range;

  let cassettes: CassettesType[] = [];

  if (type === 'slim') {
    if (size == null) {
      return {
        range,
        cassettes: [],
        message: 'Не указан размер заготовки.',
      };
    }
    cassettes = await findCassetteWithSize(type,size, Xmin, Xmax, );
  } else {
    cassettes = await findCassetteWithoutSize(type, Xmin, Xmax);
  }

  if (!cassettes.length) {
    return {
      cassettes,
      range,
      message: 'Подходящая кассета не найдена.',
    };
  }

  return {
    range,
    cassettes,
    message: null,
  };
}
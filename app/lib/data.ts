import { CassetteKind, CassettesType, SizeCassettes } from "./definitions";
import { connect, sql } from "@/app/lib/db";
import { NextRequest } from "next/server";

export async function fetchCassettes(type: string) {
    const pool = await connect();

    try {
        const result = await pool
        .request()
        .input("type", sql.NVarChar, type)
        .query<CassettesType[]>(`Select * from Cassettes where type = @type`)
        return result.recordset
    } catch (error) {
        console.error("Ошибка базы данных:", error);
        throw new Error(`Ошибка получения данных для ${type} касет.`);
    }
}

export async function fetchSize(type: string) {
    const pool = await connect();

    try {
        const result = await pool
        .request()
        .input("type", sql.NVarChar, type)
        .query<SizeCassettes[]>(`Select DISTINCT Cassettes.sizeY from Cassettes where type = @type`)
        return result.recordset
    } catch (error) {
        console.error("Ошибка базы данных:", error);
        throw new Error(`Ошибка получения размеров ${type} касет.`);
    }
}
export async function fetchSizeValues(type: string): Promise<(number)[]> {
  const rows = await fetchSize(type);
  return rows.map((row) => row.sizeY);
}

export async function fetchCassetteById(id: string) {
  const pool = await connect();

  try {
    const result = await pool
      .request()
      .input("id", sql.VarChar, id) 
      .query<CassettesType[]>(`
        SELECT
          Cassettes.id,
          Cassettes.type,
          Cassettes.diagX,
          Cassettes.sizeY,
          Cassettes.name,
          Cassettes.fence,
          Cassettes.press,
          Cassettes.strut
        FROM Cassettes
        WHERE Cassettes.id = @id;
      `);

    const data = result.recordset;

    const cassette = data.map((cassette) => ({
      ...cassette,
    }));
    return cassette[0];
  } catch (error) {
    console.error("Ошибка базы данных:", error);
    throw new Error("Ошибка выбора кассеты.");
  }
}

export async function findCassetteWithSize(type:CassetteKind, sizeY:number, Xmin:number, Xmax:number): Promise<CassettesType[]> {
    const pool = await connect();
    try {
        const result = await pool
        .request()
        .input("Xmin", sql.Float, Xmin)
        .input("Xmax", sql.Float, Xmax)
        .input("type", sql.NVarChar, type)
        .input("sizeY", sql.Int, sizeY)
        .query<CassettesType[]>(`
          Select
           Cassettes.id,
           Cassettes.name,
           Cassettes.sizeY,
           Cassettes.fence, 
           Cassettes.press, 
           Cassettes.strut 
           from Cassettes 
           where diagX BETWEEN @Xmin AND @Xmax
           and type = @type
           and sizeY = @sizeY`)
          return result.recordset

    } catch (error) {
        console.error("Ошибка базы данных:", error);
        throw new Error(`Ошибка получения касет.`);
    }
  }

export async function findCassetteWithoutSize(type:CassetteKind, Xmin:number, Xmax:number): Promise<CassettesType[]> {
    const pool = await connect();
    try {
        const result = await pool
        .request()
        .input("Xmin", sql.Float, Xmin)
        .input("Xmax", sql.Float, Xmax)
        .input("type", sql.NVarChar, type)
        .query<CassettesType[]>(`
          Select
           Cassettes.id,
           Cassettes.name,
           Cassettes.sizeY,
           Cassettes.fence, 
           Cassettes.press, 
           Cassettes.strut 
           from Cassettes 
           where diagX BETWEEN @Xmin AND @Xmax
           and type = @type`);
          return result.recordset;
    } catch (error) {
        console.error("Ошибка базы данных:", error);
        throw new Error(`Ошибка получения касет.`);
    }
}
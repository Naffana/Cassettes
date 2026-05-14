import Link from "next/link";
import { fetchCassettes } from "../lib/data";
import { CassettesType } from "../lib/definitions";
import { CreateCassette, DeleteCassette, UpdateCassette } from "./buttons";
import { ImportTxtButton } from "./importButton";

type TableProps = {
title: string;
rows: CassettesType[];
}

export default async function CassettsTable({title, rows}: TableProps) { 

    return(
    <div className="mt-6">
        <div className=" flex justify-between items-center mb-2 mx-2">
        <h1>{title}</h1>
          <div className="flex flex-row">
            <Link href='/' className="text-center p-2 mr-2 bg-gray-300 hover:bg-gray-400 rounded-lg cursor-pointer">Назад</Link>
            <CreateCassette/>
          </div>
        </div>
      <div className="inline-block min-w-full  align-middle">
        <div className="rounded-lg bg-gray-200 p-2 md:pt-0">
          <table className="hidden min-w-full text-gray-900 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
                <th scope="col" className="px-5 py-5 font-medium sm:pl-6">
                  Название
                </th>
                <th scope="col" className="py-5 font-medium">
                  Диагональ/Толщина
                </th>
                <th scope="col" className=" py-5 font-medium">
                  Размер
                </th>
                <th scope="col" className="px-5 py-5 font-medium">
                  Заборка
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Пресс
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Распорка
                </th>
                <th scope="col" className="relative py-3 pl-6 pr-3">
                  <span className="sr-only">Редактирование</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {rows?.map((cassettes) => (
                <tr
                  key={cassettes.id}
                  className="w-full border-b py-3 text-sm last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-lg [&:first-child>td:last-child]:rounded-tr-lg [&:last-child>td:first-child]:rounded-bl-lg [&:last-child>td:last-child]:rounded-br-lg"
                >
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex items-center gap-3">
                      <p>{cassettes.name}</p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cassettes.diagX}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cassettes.sizeY}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cassettes.fence}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cassettes.press}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {cassettes.strut}
                  </td>
                  <td className="whitespace-nowrap py-3 pl-6 pr-3"> 
                    <div className="flex justify-end gap-3"> 
                      <UpdateCassette id={cassettes.id} />
                      <DeleteCassette id={cassettes.id} />
                    </div> 
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    );
}
'use client'
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Link from "next/link";
import { CassetteKind, links } from "../lib/definitions";
import SizeButton from "./block-size";
import Result from "./result";
import { useState, useTransition } from "react";
import { CassetteMatch, findCassettesForRange, RangeResult } from "../lib/action";
import { calcRange } from "../lib/calc";

type CalcInput = {
  B: number|null;
  H: number|null;
  size: number|null;
};

export default function Cassettes({sizes, type}:{sizes:number[], type:CassetteKind}){
    const pathname = usePathname();
    const currentLink = links.find((link) => link.href === pathname)!;

    const { name, model, math} = currentLink;
    
    const [form, setForm] = useState<CalcInput>({ B:null, H: null, size: null });
    const [submitted, setSubmitted] = useState<CalcInput|null>(null);
    const [match, setMatch] = useState<CassetteMatch | null>(null);
    const [isPending, startTransition] = useTransition();
    
    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setSubmitted(form); 

    const range = calcRange(type, { B: form.B, H: form.H });

    if (!range) {
      setMatch({
      range: { Xmin: 0, Xmax: 0 },
      cassettes: [],
      message: 'Не заданы B и H.',
    });
    return;
    }

    startTransition(async () => {
      const res = await findCassettesForRange(type, range, form.size);
      setMatch(res);
    });
    };

     

    return (
        <form onSubmit={handleSubmit} className="h-full bg-gray-200 p-5 rounded-2xl ">
            <div className="flex flex-col items-center">
                <div className="flex flex-row justify-between w-full">
                    <div>
                        <h1 className="font-bold text-3xl 2xl:text-4xl text-nowrap">{name}</h1>
                        <p className="italic text-gray-500 text-[15px] 2xl:text-[23px]">Расчёт диапазона: {math}</p> 
                    </div>
                    <h2 className="bg-blue-400 h-fit px-3 py-2 2xl:text-[23px] rounded-lg self-end text-white font-bold">{model}</h2>
                </div>
                <div className="border-gray-300 w-fit rounded-lg bg-white flex flex-col items-center p-6 text-2xl mt-5">
                    <div>
                        <h2 className="font-bold">ВВОД ПАРАМЕТРОВ:</h2>
                        <div className="flex flex-row justify-start my-3">
                            <div id="B" className={clsx('flex flex-col mr-10',{'hidden': name === 'ЩЕЛЕВЫЕ КАССЕТЫ'})}>
                                <label >Параметр B (мм):</label>
                                <input className="border-2 text-2xl border-gray-300 rounded-lg"
                                 type="number"
                                 id="thinRoundB"
                                 step="0.01" 
                                 min="0" 
                                 placeholder="10.5"
                                 onChange={(e) =>
                                 setForm((prev) => ({ ...prev, B: e.target.value === '' ? null : Number(e.target.value) }))
                                 }/>
                            </div>
                            <div id="H" className="flex flex-col">
                                <label>Параметр H (мм):</label>
                                <input className="border-2 border-gray-300 rounded-lg text-2xl"
                                 type="number" id="thinRoundH" 
                                 step="0.01" 
                                 min="0" 
                                 placeholder="12.3"
                                 onChange={(e) =>
                                 setForm((prev) => ({ ...prev, H: e.target.value === '' ? null : Number(e.target.value) }))
                                 }
                                 />
                            </div>
                        </div>
                    </div>
                    <div className={clsx('',{'hidden':model === 'LGTM-4000-CE'})}>
                        <div>ВЫБЕРИТЕ ГАБАРИТНЫЙ РАЗМЕР ЗАГОТОВКИ:</div>
                        <div  id="thinRoundDimensions">
                        <SizeButton 
                        sizes={sizes}
                        selected={form.size}
                        onChange={(size) => setForm(prev => ({ ...prev, size }))}
                        />
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full h-24">
                <Result input={submitted} type={type}/>
            </div>
            <div className="mt-2">
                {isPending && (
                    <p className="text-sm text-gray-500">Поиск подходящих кассет...</p>
                )}

                {match && match.message && (
                    <p className="text-sm text-red-600 font-semibold">
                    {match.message}
                    </p>
                )}

                {match && match.cassettes.length > 0 && (
                    <div className="mt-2 p-3 rounded-lg bg-white border border-gray-300 text-sm max-h-48 overflow-auto">
                    <p className="font-medium mb-2">
                        Найдено кассет: {match.cassettes.length}
                    </p>
                    <div className="grid text-center grid-cols-5  gap-28 font-semibold text-gray-700 border-b border-gray-200 pb-1 mb-1">
                        <span>Название</span>
                        <span>Размер</span>
                        <span>Заборка</span>
                        <span>Пресс</span>
                        <span>Распорка</span>
                    </div>
                    <ul className="space-y-1">
                        {match.cassettes.map((c) => (
                        <li
                            key={c.id}
                            className="border border-gray-200 rounded-md px-2 py-1 flex justify-between"
                        >
                            <span>{c.name}</span>
                            <span>{c.sizeY}</span>
                            <span>{c.fence}</span>
                            <span>{c.press}</span>
                            <span>{c.strut}</span>
                        </li>
                        ))}
                    </ul>
                    </div>
                )}
            </div>
            

            <div className="flex flex-row justify-between mt-4">
                <Link href = '/' className="text-center 2xl:text-2xl w-[24%] py-2 bg-gray-300 hover:bg-gray-400 rounded-lg cursor-pointer" >
                    ← НА ГЛАВНУЮ
                </Link>
                <button className="w-[75%] py-2 2xl:text-2xl bg-blue-400 hover:bg-blue-500 rounded-lg cursor-pointer">
                    РАССЧИТАТЬ →
                </button>
            </div>
        </form>
    );
}

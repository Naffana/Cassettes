'use client';

import Link from 'next/link';
import { useActionState, useEffect, useState } from 'react';
import { Button } from './input';
import { createCassettes, State, updateCassettes} from '../lib/action';
import { usePathname } from 'next/navigation';
import { CassettesType } from '../lib/definitions';



export default function EditForm({cassettes}: {cassettes: CassettesType}) {
    
const isTechnician = cassettes.strut === 'Устанавливает наладчик';

  const [byTechnician, setByTechnician] = useState(isTechnician);
 const [value, setValue] = useState(
  !isTechnician && cassettes.strut != null && cassettes.strut !== 'Устанавливает наладчик'
    ? cassettes.strut
    : '',
);

useEffect(() => {
    const isTechnician = cassettes.strut === 'Устанавливает наладчик';
    setByTechnician(isTechnician);

    setValue(
      !isTechnician && cassettes.strut != null && cassettes.strut !== 'Устанавливает наладчик'
        ? cassettes.strut
        : '',
    );
  }, [cassettes]);

const initialState: State = { message: null, errors: {} };
const updateCassetteWithId = updateCassettes.bind(null, cassettes.id);
const [state, formAction] = useActionState(updateCassetteWithId, initialState);
return (
    <form action={formAction} className='w-[90%]'>
      <div className="rounded-md bg-gray-200 mt-10 p-4 md:p-6 2xl:mt-20 2xl:text-3xl">

        <div className='flex flex-row'>
            <div className="mb-4 mr-2 w-1/5">
                <label htmlFor="diag" className="mb-2 block text-lg 2xl:text-2xl font-medium">
                    Диагональ
                </label>
                <div className="relative mt-2 rounded-md">
                    <div className="relative">
                    <input
                        id="diag"
                        name="diagX"
                        type="number"
                        step="0.001"
                        placeholder="0.033"
                        defaultValue={cassettes.diagX}
                        className="peer block w-full rounded-md border border-gray-200 py-2 text-lg 2xl:text-2xl outline-2 placeholder:text-gray-500"
                        
                        required
                    />
                    </div>
                </div>
            </div>

            <div className="mb-4 mr-2 w-1/5">
                <label htmlFor="size" className="mb-2 block text-lg 2xl:text-2xl font-medium">
                    Размер
                </label>
                <div className="relative mt-2 rounded-md">
                    <div className="relative">
                    <input
                        id="size"
                        name="sizeY"
                        type="number"
                        step="1"
                        placeholder="1608"
                        defaultValue={cassettes.sizeY}
                        className="peer block w-full rounded-md border border-gray-200 py-2 text-lg 2xl:text-2xl outline-2 placeholder:text-gray-500"
                        
                        required
                    />
                    </div>
                </div>
            </div>

            <div className="mb-4 w-3/5">
                <label htmlFor="name" className="mb-2 block text-lg 2xl:text-2xl font-medium">
                    Название
                </label>
                <div className="relative">
                    <input
                    id="name"
                    name="name"
                    type='text'
                    placeholder='название'
                    className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 text-lg 2xl:text-2xl outline-2 placeholder:text-gray-500"
                    defaultValue={cassettes.name}
                    required
                    >
                    </input>
                </div>
            </div>
        </div>

        <div className='flex flex-row'>
            
             <div className="mb-4 w-1/2 mr-2">
                <label htmlFor="fence" className="mb-2 block text-lg 2xl:text-2xl font-medium">
                    Забор
                </label>
                <div className="relative">
                    <input
                    id="fence"
                    name="fence"
                    type='text'
                    placeholder='забор'
                    className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 text-lg 2xl:text-2xl outline-2 placeholder:text-gray-500"
                    defaultValue={cassettes.fence}
                  
                    required
                    >
                    </input>
                </div>
            </div>

            <div className="mb-4 w-1/2 ">
                <label htmlFor="press" className="mb-2 block text-lg 2xl:text-2xl font-medium">
                    Пресс
                </label>
                <div className="relative">
                    <input
                    id="press"
                    name="press"
                    type='text'
                    placeholder='пресс'
                    className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 text-lg 2xl:text-2xl outline-2 placeholder:text-gray-500"
                    defaultValue={cassettes.press}
                   
                    required
                    >
                    </input>
                </div>
            </div>
        </div>
       
        <div className='flex flex-row-reverse justify-center text-nowrap'>
            <fieldset className="space-y-2 ml-8">
                <legend className="font-semibold">Тип</legend>
                <div className='flex flex-row'>
                    <div className="flex items-center rounded-full bg-gray-300 hover:bg-gray-400 pl-2 mr-2">
                        <input
                            id='round'
                            type="radio"
                            name="type"
                            value="round"
                            defaultChecked={cassettes.type === 'round'}
                            required
                            className="h-4 w-4 2xl:h-6 2xl:w-6 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                        />
                        <label
                        htmlFor='round'
                        className="ml-2 flex cursor-pointer items-center gap-1.5  text-gray-700 px-3 py-1.5 text-md 2xl:text-xl font-medium"
                        >
                        Круглые кассеты
                        </label>
                    </div>
                    <div className="flex items-center rounded-full bg-gray-300 hover:bg-gray-400 activ:bg-gray-400 pl-2 mr-2">
                        <input
                            id='slim'
                            type="radio"
                            name="type"
                            value="slim"
                            defaultChecked={cassettes.type === 'slim'}
                            required
                            className="h-4 w-4 2xl:h-6 2xl:w-6  cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-3"
                        />
                        <label
                        htmlFor='slim'
                        className="ml-2 flex cursor-pointer items-center gap-1.5  text-gray-700 px-3 py-1.5 text-md 2xl:text-xl font-medium"
                        >
                        тонкие круглые кассеты
                        </label>
                    </div>
                    <div className="flex items-center rounded-full bg-gray-300 hover:bg-gray-400 activ:bg-gray-400 pl-2">
                        <input
                            id='slot'
                            type="radio"
                            name="type"
                            value="slot"
                            defaultChecked={cassettes.type === 'slot'}
                            required
                            className="h-4 w-4 2xl:h-6 2xl:w-6 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-3"
                        />
                        <label
                        htmlFor='slot'
                        className="ml-2 flex cursor-pointer items-center gap-1.5  text-gray-700 px-3 py-1.5 text-md 2xl:text-xl font-medium"
                        >
                        щелевые кассеты
                        </label>
                    </div>
                </div>
            </fieldset>
            <div>
                <fieldset className="space-y-2">
                    <legend className="font-semibold">Распорка</legend>
                    <div className='flex flex-row'>
                        <div className="flex items-center rounded-full bg-gray-300 hover:bg-gray-400 activ:bg-gray-400 pl-2 mr-2">
                            <input
                                id='value'
                                type="radio"
                                name="installMode"
                                value="custom"
                                required
                                checked={!byTechnician}
                                onChange={() => setByTechnician(false)}
                                className="h-4 w-4 2xl:h-6 2xl:w-6 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-2"
                            />
                            <label
                            htmlFor='value'
                            className="ml-2 flex cursor-pointer items-center gap-1.5  text-gray-700 px-3 py-1.5 text-md 2xl:text-xl font-medium"
                            >
                            Указать число 
                            </label>
                        </div>
                        <div className="flex items-center rounded-full bg-gray-300  hover:bg-gray-400 pl-2">
                            <input
                                id='technician'
                                type="radio"
                                name="installMode"
                                value="technician"
                                required
                                checked={byTechnician}
                                onChange={() => setByTechnician(true)}
                                className="h-4 w-4 2xl:h-6 2xl:w-6 cursor-pointer border-gray-300 bg-gray-100 text-gray-600 focus:ring-3"
                            />
                            <label
                            htmlFor='technician'
                            className="ml-2 flex cursor-pointer items-center gap-1.5  text-gray-700 px-3 py-1.5 text-md 2xl:text-xl font-medium"
                            >
                            устанавливает наладчик
                            </label>
                        </div>
                    </div>
                </fieldset>

                <div className="flex items-center gap-2">
                    <input
                    type="number"
                    min={0}
                    step={0.01}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    disabled={byTechnician} 
                    className={`border rounded-md text-lg 2xl:text-2xl bg-gray-100 border-gray-400 px-2 py-1 w-34 mt-2 ${
                        byTechnician ? 'bg-gray-400 text-gray-100 cursor-not-allowed' : ''
                    }`}
                    placeholder="Распорка"
                    />
                    <span className="text-sm 2xl:text-2xl text-gray-500 text-nowrap">
                    {byTechnician
                        ? 'Значение: "Устанавливает наладчик"'
                        : `Значение: ${value || '—'}`}
                    </span>
                </div>
                <input
                type="hidden"
                name="strut"
                value={byTechnician ? 'Устанавливает наладчик' : value}
                />
                <div aria-live="polite" aria-atomic="true">
                {state.message && (
                    <p className="text-sm text-red-600">{state.message}</p>  
                )}
                </div>
             </div>
        </div>
        

      </div>
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/db/slim"
          className="flex h-10 items-center rounded-lg bg-gray-200 px-4 text-sm font-medium  transition-colors hover:bg-gray-300"
        >
         Назад
        </Link>
        <Button type="submit">Сохранить</Button>
      </div>
    </form>
  );
}


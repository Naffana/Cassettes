'use client'
import { useState } from "react";
import {fetchSizeValues } from "../lib/data";
import clsx from "clsx";

type Props = {
    sizes:number[];
    selected: number | null;
    onChange: (size: number) => void;
}

export default function SizeButton({sizes, selected, onChange}:Props){
    return (
        <div className="w-full flex flex-row flex-wrap">
            {sizes.map((size,index)=>{
                const key = `${size}-${index}`;
                const isActive = selected === size;
                return(
                <div className="mt-5" key = {key}>
                    <label  className={clsx(" cursor-pointer rounded-full p-2 mr-3 border-2",
                            isActive
                            ? "bg-blue-400 border-blue-500 text-white"
                            :"bg-gray-300 border-gray-400 hover:bg-gray-400 text-gray-600" 
                            ) } 
                            htmlFor={String(size)}>
                       {size}
                        <input
                        type="radio"
                        name="size"
                        id={String(size)}
                        value={size}
                        checked={isActive}
                        className="sr-only focus:bg-blue-300"
                        onChange={() => onChange(size)}
                        /> 
                    </label>
                </div>
                )
            }
            )}
        </div>
    );
}
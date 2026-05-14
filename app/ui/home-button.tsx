'use client'

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links } from "../lib/definitions";

export default function HomeButton(){
  const pathname = usePathname();

    return (
        <>
        {links.map((link) => {
            return(
           <Link key={link.href} className= {clsx(
            "cursor-pointer 2xl:text-2xl text-nowrap my-1 w-full bg-blue-200 hover:bg-blue-300 rounded-xl shadow-md transition-all flex flex-col justify-center items-center",
            {'bg-blue-400 hover:bg-blue-400': pathname === link.href,},
           )}  href={link.href}>
                <p className="font-bold p-5">
                    <span>{link.span}</span>
                    {link.name}
                </p>
                <p className="italic 2xl:text-xl ld:text-xs">{link.model}</p>
            </Link>
            );
        })}
        </>
    );
}
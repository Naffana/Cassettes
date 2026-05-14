'use client'

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { linksDB } from "../lib/definitions";

export default function NavButton(){
  const pathname = usePathname();

    return (
        <>
        {linksDB.map((link) => {
            return(
           <Link key={link.href} className= {clsx(
            "cursor-pointer 2xl:text-2xl text-nowrap mx-1 bg-blue-200 hover:bg-blue-300 rounded-xl shadow-md transition-all flex flex-col justify-center items-center",
            {'bg-blue-400 hover:bg-blue-400': pathname === link.href,},
           )}  href={link.href}>
                <p className="font-bold p-5">
                    {link.name}
                </p>
                <p className="italic 2xl:text-xl ld:text-xs">{link.model}</p>
            </Link>
            );
        })}
        </>
    );
}
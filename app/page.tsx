
import HomeButton from "./ui/home-button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
        <div className="text-center font-bold text-2xl pt-10" >СИСТЕМА ПОДБОРА КАССЕТ</div>
        <div className="w-5/6 h-5/7 bg-gray-200 p-5 rounded-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="grid grid-cols-3 grid-rows-2 gap-5 h-full">
             <HomeButton/>
              <button className="cursor-pointer 2xl:text-2xl shadow-md transition-all text-center col-span-3 row-span-1 hover:bg-green-600 bg-green-500 text-white p-8 rounded-xl font-bold text-xl row-start-2">
                <Link href="/db/slim">
                <p><span>📁</span> БАЗЫ ДАННЫХ</p>
                <p className="italic">база данных кассет</p>
                </Link>
              </button>
            </div>
        </div>
    </div>
  );
}

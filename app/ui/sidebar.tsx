import NavButton from "./nav-links";


export default function Sidebar() {
    return(
        <div className="w-auto h-fill p-2 2xl:mt-[2%] left-1/2 -translate-x-1/2 absolute flex justify-around  flex-row items-center px-3 my-3 rounded-2xl bg-gray-200" >
           <NavButton/>
        </div >
    )
}
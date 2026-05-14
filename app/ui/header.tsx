import HomeButton  from "./home-button";

export default async function Header() {
    return(
        <header className="h-fill p-2 2xl:mt-[2%] flex justify-around  flex-col items-center px-3 my-3 rounded-2xl bg-gray-200">
           <HomeButton/>
        </header>
    )
}
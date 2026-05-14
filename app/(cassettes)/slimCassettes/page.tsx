import { fetchSizeValues } from "@/app/lib/data";
import Cassettes from "@/app/ui/cassettes";

export default async function SlimCassette() {
 const type = 'slim';
   const sizes = await fetchSizeValues(type)
   return (
         <>
         <Cassettes sizes={sizes} type={type}/>
         </>
   );
}
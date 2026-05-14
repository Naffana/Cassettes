import { fetchSizeValues } from "@/app/lib/data";
import Cassettes from "@/app/ui/cassettes";

export default async function RoundCassette() {
  const type = 'round';
  const sizes = await fetchSizeValues(type)
  return (
        <>
        <Cassettes sizes={sizes} type={type}/>
        </>
  );
}
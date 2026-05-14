import { fetchSizeValues } from "@/app/lib/data";
import Cassettes from "@/app/ui/cassettes";

export default async function SlotCassette() {
  const type = 'slot';
    const sizes = await fetchSizeValues(type)
    return (
          <>
          <Cassettes sizes={sizes} type={type}/>
          </>
    );
}
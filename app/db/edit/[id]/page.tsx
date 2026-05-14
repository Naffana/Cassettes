import { fetchCassetteById } from "@/app/lib/data";
import EditForm from "@/app/ui/edit-form";

export default async function edit(props: { params: Promise<{ id: string }> }) {
   const params = await props.params;
  const id = params.id;
  const cassette = await fetchCassetteById(id)
  
    return (
        <div className="flex justify-center">
            <EditForm cassettes={cassette}/>
        </div>
    );
}

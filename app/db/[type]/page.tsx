
import { fetchCassettes } from "@/app/lib/data";
import CassettsTable from "../../ui/table";
import { CassetteKind, linksDB } from "@/app/lib/definitions";
import { ImportTxtButton } from "@/app/ui/importButton";
import { ExportCassettesButton } from "@/app/ui/export";


export default async function Page(props:{params: Promise<{type: CassetteKind}>})
{ 
  const params = await props.params;
  const currentLink = linksDB.find((link)=>link.href === `/db/${params.type}`)!;
  const cassettes = await fetchCassettes(currentLink.type);

  return (
        <div>
         <CassettsTable 
         title={currentLink.name}
         rows={cassettes}
         />
         <div className="flex flex-row justify-between">
         <ExportCassettesButton type = {params.type}/>
         <ImportTxtButton cassetteType={params.type} label="Импорт из файла" className="flex flex-col justify-start items-end my-2"/>
         </div>
        </div>
  );
}
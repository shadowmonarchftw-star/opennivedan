import { getAllProcedures } from "@/lib/procedures";
import { ProcedureDirectory } from "@/components/ProcedureDirectory";

export default function HomePage() {
  const procedures = getAllProcedures();
  return <ProcedureDirectory procedures={procedures} />;
}

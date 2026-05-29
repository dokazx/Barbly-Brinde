import { auth } from "@/lib/auth";
import { getClientByKey } from "@/lib/clients";
import CompetidoresContent from "@/components/dashboard/CompetidoresContent";

export default async function CompetidoresPage() {
  const session = await auth();
  const client = getClientByKey(session!.user!.email!);
  return <CompetidoresContent client={client!} />;
}

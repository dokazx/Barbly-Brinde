import { auth } from "@/lib/auth";
import { getClientByKey } from "@/lib/clients";
import AcoesContent from "@/components/dashboard/AcoesContent";

export default async function AcoesPage() {
  const session = await auth();
  const client = getClientByKey(session!.user!.email!);
  return <AcoesContent client={client!} />;
}

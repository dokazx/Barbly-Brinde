import { auth } from "@/lib/auth";
import { getClientByKey } from "@/lib/clients";
import ConteudoContent from "@/components/dashboard/ConteudoContent";

export default async function ConteudoPage() {
  const session = await auth();
  const client = getClientByKey(session!.user!.email!);
  return <ConteudoContent client={client!} />;
}

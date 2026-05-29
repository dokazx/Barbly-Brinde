import { auth } from "@/lib/auth";
import { getClientByKey } from "@/lib/clients";
import SeoContent from "@/components/dashboard/SeoContent";

export default async function SeoPage() {
  const session = await auth();
  const client = getClientByKey(session!.user!.email!);
  return <SeoContent client={client!} />;
}

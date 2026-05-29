import { auth } from "@/lib/auth";
import { getClientByKey } from "@/lib/clients";
import AdsContent from "@/components/dashboard/AdsContent";

export default async function AdsPage() {
  const session = await auth();
  const client = getClientByKey(session!.user!.email!);
  return <AdsContent client={client!} />;
}

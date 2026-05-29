import { auth } from "@/lib/auth";
import { getClientByKey } from "@/lib/clients";
import OverviewContent from "@/components/dashboard/OverviewContent";

export default async function DashboardPage() {
  const session = await auth();
  const client = getClientByKey(session!.user!.email!);
  return <OverviewContent client={client!} />;
}

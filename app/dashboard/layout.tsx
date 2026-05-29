import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getClientByKey } from "@/lib/clients";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user?.email) redirect("/login");

  const client = getClientByKey(session.user.email);
  if (!client) redirect("/login");

  return <DashboardShell client={client}>{children}</DashboardShell>;
}

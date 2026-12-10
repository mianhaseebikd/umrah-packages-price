import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";

export const instant = false;

export default async function AdminDashboardLayout({ children }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return <AdminShell user={session}>{children}</AdminShell>;
}

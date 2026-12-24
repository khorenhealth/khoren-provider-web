import { RequireAuth } from "@/components/_core/auth/auth-gate";
import { DashboardShell } from "@/components/_core/dashboard/layout/dashboard-shell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth>
      <DashboardShell>{children}</DashboardShell>
    </RequireAuth>
  );
}

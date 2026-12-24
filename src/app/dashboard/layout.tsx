import { RedirectIfProfileIncomplete, RequireAuth } from "@/components/_core/auth/auth-gate";
import { DashboardPageAccess } from "@/components/_core/dashboard/layout/dashboard-page-access";
import { DashboardShell } from "@/components/_core/dashboard/layout/dashboard-shell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth>
      <RedirectIfProfileIncomplete>
        <DashboardShell>
          <DashboardPageAccess>{children}</DashboardPageAccess>
        </DashboardShell>
      </RedirectIfProfileIncomplete>
    </RequireAuth>
  );
}

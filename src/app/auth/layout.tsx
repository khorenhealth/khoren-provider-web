import { RedirectIfAuthenticated } from "@/components/_core/auth/auth-gate";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RedirectIfAuthenticated>
      <div className="min-h-screen">{children}</div>
    </RedirectIfAuthenticated>
  );
}

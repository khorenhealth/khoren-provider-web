import { RequireAuth } from "@/components/_core/auth/auth-gate";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAuth>
      <div className="min-h-dvh bg-white">{children}</div>
    </RequireAuth>
  );
}

import { redirect } from "next/navigation";

import { AuthRecoveryShowcase } from "@/components/_core/auth/auth-recovery-showcase";
import { AuthSplitLayout } from "@/components/_core/auth/auth-split-layout";
import { VerifyEmailForm } from "@/components/_core/auth/verify-email-form";

type VerifyEmailPageProps = {
  searchParams: Promise<{ email?: string }>;
};

export default async function VerifyEmailPage({
  searchParams,
}: VerifyEmailPageProps) {
  const params = await searchParams;
  const email = params.email?.trim();

  if (!email) {
    redirect("/auth/sign-up");
  }

  return (
    <AuthSplitLayout panel={<AuthRecoveryShowcase />}>
      <VerifyEmailForm email={email} />
    </AuthSplitLayout>
  );
}

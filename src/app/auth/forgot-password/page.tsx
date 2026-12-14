import { AuthRecoveryShowcase } from "@/components/_core/auth/auth-recovery-showcase";
import { AuthSplitLayout } from "@/components/_core/auth/auth-split-layout";
import { ForgotPasswordForm } from "@/components/_core/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthSplitLayout panel={<AuthRecoveryShowcase />}>
      <ForgotPasswordForm />
    </AuthSplitLayout>
  );
}

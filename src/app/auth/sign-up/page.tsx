import { AuthSplitLayout } from "@/components/_core/auth/auth-split-layout";
import { SigninShowcase } from "@/components/_core/auth/signin-showcase";
import { SignupForm } from "@/components/_core/auth/signup-form";

export default function SignupPage() {
  return (
    <AuthSplitLayout panel={<SigninShowcase />}>
      <SignupForm />
    </AuthSplitLayout>
  );
}

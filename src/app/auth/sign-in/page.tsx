import { AuthSplitLayout } from "@/components/_core/auth/auth-split-layout";
import { SigninForm } from "@/components/_core/auth/signin-form";
import { SigninShowcase } from "@/components/_core/auth/signin-showcase";

export default function SignInPage() {
  return (
    <AuthSplitLayout panel={<SigninShowcase />}>
      <SigninForm />
    </AuthSplitLayout>
  );
}

import Image from "next/image";

import {
  AuthCaptionCard,
  AuthImageFrame,
} from "@/components/_core/auth/auth-image-panel";

export function AuthRecoveryShowcase() {
  return (
    <AuthImageFrame>
      <Image
        src="/images/pngs/forgot-password.png"
        alt="Laptop showing a fingerprint sign-in screen"
        fill
        priority
        className="object-cover object-top"
        sizes="50vw"
      />
      <AuthCaptionCard
        title="Security"
        description="No worries, it happens to the best of us. Let's get you back in."
        iconSrc="/images/svgs/padlock.svg"
        iconClassName="h-14 w-[50px]"
      />
    </AuthImageFrame>
  );
}

import { Suspense } from "react";

import { ProfileSetup } from "@/components/_core/profile";

export default function ProfilePage() {
  return (
    <Suspense>
      <ProfileSetup />
    </Suspense>
  );
}

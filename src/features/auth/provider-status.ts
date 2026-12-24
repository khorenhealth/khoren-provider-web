import type { AuthUser } from "@/stores/auth";

export const DASHBOARD_PATH = "/dashboard";
export const PROFILE_PATH = "/profile";
export const SIGN_IN_PATH = "/auth/sign-in";

export function isApprovedProvider(user: AuthUser | null | undefined) {
  return user?.status === "approved";
}

export function needsProfileSetup(completedSteps: number[] | null | undefined) {
  return !completedSteps || completedSteps.length === 0;
}

export function providerHomePath(completedSteps: number[] | null | undefined) {
  return needsProfileSetup(completedSteps) ? PROFILE_PATH : DASHBOARD_PATH;
}

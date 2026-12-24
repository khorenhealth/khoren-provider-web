"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import {
  PROFILE_PATH,
  SIGN_IN_PATH,
  isApprovedProvider,
  needsProfileSetup,
  providerHomePath,
} from "@/features/auth/provider-status";
import { useCurrentUser } from "@/features/auth/use-current-user";
import { useAuthStore } from "@/stores/auth";

function useAuthHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });

    void useAuthStore.persist.rehydrate();
    if (useAuthStore.persist.hasHydrated()) {
      setHydrated(true);
    }

    return unsub;
  }, []);

  return hydrated;
}

export function useResolvedUser() {
  const hydrated = useAuthHydrated();
  const token = useAuthStore((state) => state.token);
  const storedUser = useAuthStore((state) => state.user);
  const completedSteps = useAuthStore((state) => state.completed_steps);
  const currentUser = useCurrentUser();
  const user = currentUser.data ?? storedUser;
  const waitingForUser =
    Boolean(token) && currentUser.isPending && storedUser?.status == null;

  return {
    hydrated,
    token,
    user,
    completedSteps,
    waitingForUser,
    approved: isApprovedProvider(user),
    needsProfileSetup: needsProfileSetup(completedSteps),
    currentUser,
  };
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { hydrated, token } = useResolvedUser();

  useEffect(() => {
    if (hydrated && !token) {
      router.replace(SIGN_IN_PATH);
    }
  }, [hydrated, router, token]);

  if (!hydrated || !token) return null;
  return children;
}

export function RedirectIfAuthenticated({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { hydrated, token, completedSteps } = useResolvedUser();

  useEffect(() => {
    if (hydrated && token) {
      router.replace(providerHomePath(completedSteps));
    }
  }, [completedSteps, hydrated, router, token]);

  if (!hydrated || token) return null;
  return children;
}

export function RedirectIfProfileIncomplete({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { hydrated, token, needsProfileSetup: incomplete } = useResolvedUser();

  useEffect(() => {
    if (hydrated && token && incomplete) {
      router.replace(PROFILE_PATH);
    }
  }, [hydrated, incomplete, router, token]);

  if (!hydrated || !token || incomplete) return null;
  return children;
}

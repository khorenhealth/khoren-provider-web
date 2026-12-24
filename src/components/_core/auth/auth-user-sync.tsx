"use client";

import { useEffect } from "react";

import { useCurrentUser } from "@/features/auth/use-current-user";
import { isApiError } from "@/lib/api/client";
import { useAuthStore } from "@/stores/auth";

export function AuthUserSync() {
  const token = useAuthStore((state) => state.token);
  const currentUser = useCurrentUser();

  useEffect(() => {
    if (!token || !currentUser.data) return;
    useAuthStore.getState().setUser(currentUser.data);
  }, [currentUser.data, token]);

  useEffect(() => {
    if (!isApiError(currentUser.error) || currentUser.error.status !== 401) {
      return;
    }

    useAuthStore.getState().clearSession();
  }, [currentUser.error]);

  return null;
}

"use client";

import { useQuery } from "@tanstack/react-query";

import { api, isApiError } from "@/lib/api/client";
import { useAuthStore, type AuthUser } from "@/stores/auth";

export const CURRENT_USER_QUERY_KEY = ["current-user"] as const;

function readUser(payload: unknown): AuthUser {
  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as { data: AuthUser }).data;
  }

  return payload as AuthUser;
}

export async function fetchCurrentUser() {
  const payload = await api<unknown>("/api/user");
  return readUser(payload);
}

export function useCurrentUser() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: fetchCurrentUser,
    enabled: Boolean(token),
    staleTime: 15_000,
    retry: (failureCount, error) => {
      if (isApiError(error) && error.status === 401) return false;
      return failureCount < 2;
    },
  });
}

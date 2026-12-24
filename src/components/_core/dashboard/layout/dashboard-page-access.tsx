"use client";

import type { ReactNode } from "react";

import { useResolvedUser } from "@/components/_core/auth/auth-gate";
import { DashboardLocked } from "@/components/_core/dashboard/layout/dashboard-locked";

export function DashboardPageAccess({ children }: { children: ReactNode }) {
  const { waitingForUser, approved } = useResolvedUser();

  if (waitingForUser) return null;
  if (!approved) return <DashboardLocked />;
  return children;
}

"use client";

import { Clock3, ShieldX } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import { useResolvedUser } from "@/components/_core/auth/auth-gate";
import { cn } from "@/lib/utils";

export function DashboardLocked() {
  const { user, currentUser } = useResolvedUser();
  const rejected = user?.status === "rejected";

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-lg flex-col items-start justify-center">
      <div
        className={cn(
          "flex size-12 items-center justify-center rounded-full",
          rejected
            ? "bg-[#FDECEC] text-[#E85A4F]"
            : "bg-healiu-blue-light text-healiu-blue",
        )}
      >
        {rejected ? (
          <ShieldX className="size-6" />
        ) : (
          <Clock3 className="size-6" />
        )}
      </div>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-healiu-dark-dark">
        {rejected ? "Application not approved" : "Account under review"}
      </h1>
      <p className="mt-2 text-sm leading-6 text-healiu-dark">
        {rejected
          ? "Your provider application was not approved, so dashboard pages are unavailable. Contact support if you think this is a mistake."
          : "An admin still needs to review your provider account. Dashboard pages stay locked until the account is approved."}
      </p>

      {rejected ? null : (
        <Button
          type="button"
          className={cn(ctaPrimaryClassName, "mt-8 h-11 rounded-xl px-6")}
          style={ctaPrimaryStyle}
          disabled={currentUser.isFetching}
          onClick={() => {
            void currentUser.refetch();
          }}
        >
          {currentUser.isFetching ? "Checking status..." : "Check status"}
        </Button>
      )}
    </div>
  );
}

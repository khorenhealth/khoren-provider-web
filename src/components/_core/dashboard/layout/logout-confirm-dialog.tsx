"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";

export function LogoutConfirmDialog({
  open,
  pending,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  pending: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (pending) return;
        onOpenChange(nextOpen);
      }}
    >
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-[80] bg-[#102844]/40" />
        <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-[80] w-[calc(100%-2rem)] max-w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white px-6 py-6 shadow-[0_24px_60px_rgba(16,40,68,0.22)]">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#FDECEC] text-[#E85A4F]">
            <LogOut className="size-5" />
          </div>
          <AlertDialog.Title className="mt-4 text-center text-xl font-bold tracking-tight text-healiu-dark-dark">
            Log out?
          </AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-center text-sm leading-6 text-healiu-dark">
            You will need to sign in again to access your dashboard.
          </AlertDialog.Description>

          <div className="mt-6 flex items-center justify-center gap-3">
            <AlertDialog.Close
              type="button"
              disabled={pending}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#E7EEF5] px-5 text-sm font-semibold text-healiu-dark-dark transition-colors hover:bg-[#DCE6F0] disabled:opacity-60"
            >
              Cancel
            </AlertDialog.Close>
            <Button
              type="button"
              disabled={pending}
              onClick={onConfirm}
              className="h-10 rounded-full border-0 bg-[#E85A4F] px-5 text-sm font-semibold text-white hover:bg-[#D9483E]"
            >
              {pending ? "Signing out..." : "Log out"}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

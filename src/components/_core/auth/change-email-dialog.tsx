"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Dialog } from "@base-ui/react/dialog";

import { FloatingField } from "@/components/_core/auth/auth-fields";
import { Button } from "@/components/ui/button";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import {
  useChangeUnverifiedEmail,
  type ChangeUnverifiedEmailResult,
} from "@/features/auth/use-change-unverified-email";
import { clearFieldError, splitApiErrors } from "@/lib/api/form-errors";
import type { FieldErrors } from "@/lib/api/client";
import { cn } from "@/lib/utils";

const fields = ["email", "password", "new_email"] as const;

export function ChangeEmailDialog({
  open,
  email,
  onOpenChange,
  onChanged,
}: {
  open: boolean;
  email: string;
  onOpenChange: (open: boolean) => void;
  onChanged: (result: ChangeUnverifiedEmailResult) => void;
}) {
  const changeEmail = useChangeUnverifiedEmail();
  const [currentEmail, setCurrentEmail] = useState(email);
  const [password, setPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (!open) return;
    setCurrentEmail(email);
    setPassword("");
    setNewEmail("");
    setFormError(null);
    setFieldErrors({});
  }, [open, email]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    try {
      const result = await changeEmail.mutateAsync({
        email: currentEmail.trim(),
        password,
        new_email: newEmail.trim(),
      });
      onChanged(result);
      onOpenChange(false);
    } catch (error) {
      const { fieldErrors: nextFieldErrors, formError: nextFormError } =
        splitApiErrors(
          error,
          fields,
          "Could not change your email. Check your connection and try again.",
        );
      setFieldErrors(nextFieldErrors);
      setFormError(nextFormError);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[80] bg-[#102844]/40" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-[80] w-[calc(100%-2rem)] max-w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white px-6 py-6 shadow-[0_24px_60px_rgba(16,40,68,0.22)]">
          <Dialog.Title className="text-xl font-bold tracking-tight text-healiu-dark-dark">
            Change email
          </Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-healiu-dark">
            Update the address while it is still unverified. We will send a new
            code.
          </Dialog.Description>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <FloatingField
              id="change-email-current"
              name="email"
              label="Current email"
              type="email"
              placeholder="Enter email"
              autoComplete="email"
              required
              value={currentEmail}
              error={fieldErrors.email?.[0]}
              onChange={(value) => {
                setCurrentEmail(value);
                setFieldErrors((current) => clearFieldError(current, "email"));
              }}
            />
            <FloatingField
              id="change-email-password"
              name="password"
              label="Password"
              type="password"
              placeholder="Enter password"
              autoComplete="current-password"
              required
              value={password}
              error={fieldErrors.password?.[0]}
              onChange={(value) => {
                setPassword(value);
                setFieldErrors((current) =>
                  clearFieldError(current, "password"),
                );
              }}
            />
            <FloatingField
              id="change-email-new"
              name="new_email"
              label="New email"
              type="email"
              placeholder="Enter new email"
              autoComplete="email"
              required
              value={newEmail}
              error={fieldErrors.new_email?.[0]}
              onChange={(value) => {
                setNewEmail(value);
                setFieldErrors((current) =>
                  clearFieldError(current, "new_email"),
                );
              }}
            />

            {formError ? (
              <p className="text-sm text-red-500" role="alert">
                {formError}
              </p>
            ) : null}

            <div className="flex items-center justify-end gap-3 pt-1">
              <Dialog.Close
                type="button"
                className="inline-flex h-10 items-center justify-center rounded-full bg-[#E7EEF5] px-5 text-sm font-semibold text-healiu-dark-dark transition-colors hover:bg-[#DCE6F0]"
              >
                Cancel
              </Dialog.Close>
              <Button
                type="submit"
                disabled={changeEmail.isPending}
                className={cn(ctaPrimaryClassName, "h-10 rounded-full px-5")}
                style={ctaPrimaryStyle}
              >
                {changeEmail.isPending ? "Updating..." : "Update email"}
              </Button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

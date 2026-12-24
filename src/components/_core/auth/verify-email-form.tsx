"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { ChangeEmailDialog } from "@/components/_core/auth/change-email-dialog";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import type { ChangeUnverifiedEmailResult } from "@/features/auth/use-change-unverified-email";
import { useResendEmail } from "@/features/auth/use-resend-email";
import { providerHomePath } from "@/features/auth/provider-status";
import { useVerifyEmail } from "@/features/auth/use-verify-email";
import { isApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 5 * 60 + 32;

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function secondsUntil(timestamp: string) {
  const availableAt = Date.parse(timestamp);
  if (Number.isNaN(availableAt)) return RESEND_SECONDS;
  return Math.max(0, Math.ceil((availableAt - Date.now()) / 1000));
}

export function VerifyEmailForm({ email }: { email: string }) {
  const router = useRouter();
  const verifyEmail = useVerifyEmail();
  const resendEmail = useResendEmail();
  const [code, setCode] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [resendError, setResendError] = useState<string | null>(null);
  const [activeEmail, setActiveEmail] = useState(email);
  const [changeEmailOpen, setChangeEmailOpen] = useState(false);

  useEffect(() => {
    setActiveEmail(email);
  }, [email]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => (current > 0 ? current - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  function handleEmailChanged(result: ChangeUnverifiedEmailResult) {
    setActiveEmail(result.email);
    setCode("");
    setVerifyError(null);
    setResendError(null);
    setSecondsLeft(secondsUntil(result.resend_available_at));
    router.replace(
      `/auth/verify-email?${new URLSearchParams({ email: result.email })}`,
    );
  }

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setVerifyError(null);

    try {
      const result = await verifyEmail.mutateAsync({ email: activeEmail, code });
      router.push(providerHomePath(result.completed_steps));
    } catch (error) {
      setVerifyError(
        isApiError(error)
          ? (error.errors.code?.[0] ?? error.message)
          : "Could not verify your email. Check your connection and try again.",
      );
    }
  }

  async function handleResend() {
    setResendError(null);

    try {
      const result = await resendEmail.mutateAsync({ email: activeEmail });
      setSecondsLeft(
        result.resend_available_at
          ? secondsUntil(result.resend_available_at)
          : RESEND_SECONDS,
      );
    } catch (error) {
      if (isApiError(error) && error.status === 429) {
        const availableAt =
          error.data &&
          typeof error.data === "object" &&
          "resend_available_at" in error.data &&
          typeof error.data.resend_available_at === "string"
            ? error.data.resend_available_at
            : null;
        if (availableAt) setSecondsLeft(secondsUntil(availableAt));
      }

      setResendError(
        isApiError(error)
          ? error.message
          : "Could not resend the code. Check your connection and try again.",
      );
    }
  }

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold tracking-tight text-healiu-dark-dark">
        Email Verification
      </h1>
      <p className="mt-2 text-sm leading-6 text-healiu-dark">
        Check your email, we sent a code to{" "}
        <span className="font-semibold text-healiu-blue">{activeEmail}</span>. If
        this is not your mail,{" "}
        <button
          type="button"
          onClick={() => setChangeEmailOpen(true)}
          className="font-semibold text-healiu-blue hover:text-healiu-blue-hover"
        >
          Change email
        </button>
        .
      </p>

      <form className="mt-8 space-y-6" onSubmit={handleVerify}>
        <InputOTP
          maxLength={CODE_LENGTH}
          value={code}
          onChange={(value) => {
            setCode(value);
            setVerifyError(null);
          }}
          containerClassName="w-full justify-between gap-2 sm:gap-3"
        >
          <InputOTPGroup className="w-full justify-between gap-2 sm:gap-3">
            {Array.from({ length: CODE_LENGTH }).map((_, index) => (
              <InputOTPSlot
                key={index}
                index={index}
                aria-invalid={Boolean(verifyError) || undefined}
                className="size-12 rounded-xl border border-border bg-white text-base font-semibold text-healiu-dark-dark first:rounded-xl first:border-l last:rounded-xl data-[active=true]:border-healiu-blue data-[active=true]:ring-healiu-blue/20 sm:size-14"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>

        {verifyError ? (
          <p className="text-sm text-red-500" role="alert">
            {verifyError}
          </p>
        ) : null}

        <Button
          type="submit"
          className={cn(ctaPrimaryClassName, "h-11 w-full rounded-xl")}
          style={ctaPrimaryStyle}
          disabled={verifyEmail.isPending || code.length < CODE_LENGTH}
        >
          {verifyEmail.isPending ? "Verifying..." : "Verify"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-healiu-dark">
        Didn&apos;t get a code?{" "}
        {secondsLeft > 0 ? (
          <span className="font-semibold text-healiu-blue">
            {formatTime(secondsLeft)}
          </span>
        ) : (
          <button
            type="button"
            className="font-semibold text-healiu-blue hover:text-healiu-blue-hover disabled:opacity-60"
            onClick={handleResend}
            disabled={resendEmail.isPending}
          >
            {resendEmail.isPending ? "Sending..." : "Resend"}
          </button>
        )}
      </p>
      {resendError ? (
        <p className="mt-2 text-center text-sm text-red-500" role="alert">
          {resendError}
        </p>
      ) : null}

      <ChangeEmailDialog
        open={changeEmailOpen}
        email={activeEmail}
        onOpenChange={setChangeEmailOpen}
        onChanged={handleEmailChanged}
      />
    </div>
  );
}

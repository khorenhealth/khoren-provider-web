"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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
import { cn } from "@/lib/utils";

const initialSeconds = 5 * 60 + 32;

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function VerifyEmailForm({ email }: { email: string }) {
  const [code, setCode] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((value) => Math.max(0, value - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold tracking-tight text-healiu-dark-dark">
        Email Verification
      </h1>
      <p className="mt-2 text-sm leading-6 text-healiu-dark">
        Check your email, we sent a code to{" "}
        <span className="font-semibold text-healiu-blue">{email}</span>. If this
        is not your mail,{" "}
        <Link
          href="/auth/sign-up"
          className="font-semibold text-healiu-blue hover:text-healiu-blue-hover"
        >
          Change email
        </Link>
        .
      </p>

      <form
        className="mt-8 space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <InputOTP
          maxLength={6}
          value={code}
          onChange={setCode}
          containerClassName="w-full justify-between gap-2 sm:gap-3"
        >
          <InputOTPGroup className="w-full justify-between gap-2 sm:gap-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <InputOTPSlot
                key={index}
                index={index}
                className="size-12 rounded-xl border border-border bg-white text-base font-semibold text-healiu-dark-dark first:rounded-xl first:border-l last:rounded-xl data-[active=true]:border-healiu-blue data-[active=true]:ring-healiu-blue/20 sm:size-14"
              />
            ))}
          </InputOTPGroup>
        </InputOTP>

        <Button
          type="submit"
          className={cn(ctaPrimaryClassName, "h-11 w-full rounded-xl")}
          style={ctaPrimaryStyle}
          disabled={code.length < 6}
        >
          Verify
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
            className="font-semibold text-healiu-blue hover:text-healiu-blue-hover"
            onClick={() => setSecondsLeft(initialSeconds)}
          >
            Resend
          </button>
        )}
      </p>
    </div>
  );
}

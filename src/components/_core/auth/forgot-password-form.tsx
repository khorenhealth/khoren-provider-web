"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { FloatingField } from "@/components/_core/auth/auth-fields";
import { Button } from "@/components/ui/button";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import { cn } from "@/lib/utils";

export function ForgotPasswordForm() {
  const [emailError, setEmailError] = useState<string | null>(null);
  const [formMessage, setFormMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmailError(null);
    setFormMessage(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();

    if (!email) {
      setEmailError("Enter the email for your account.");
      return;
    }

    setFormMessage(
      "Password reset is not available yet. Please contact support or return to sign in.",
    );
  }

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold tracking-tight text-healiu-dark-dark">
        Forgot password?
      </h1>
      <p className="mt-2 text-sm text-healiu-dark">
        Enter your email address to reset your password
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <FloatingField
          id="email"
          label="Email"
          type="email"
          placeholder="Enter email"
          autoComplete="email"
          required
          error={emailError}
          onChange={() => setEmailError(null)}
        />

        {formMessage ? (
          <p className="text-sm text-healiu-dark" role="status">
            {formMessage}
          </p>
        ) : null}

        <Button
          type="submit"
          className={cn(ctaPrimaryClassName, "h-11 w-full rounded-xl")}
          style={ctaPrimaryStyle}
        >
          Continue
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-healiu-dark">
        Remembered your password?{" "}
        <Link
          href="/auth/sign-in"
          className="font-semibold text-healiu-dark-dark hover:text-healiu-blue"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

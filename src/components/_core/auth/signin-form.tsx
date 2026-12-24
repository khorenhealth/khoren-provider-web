"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

import { FloatingField, GoogleIcon } from "@/components/_core/auth/auth-fields";
import { Button } from "@/components/ui/button";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import { providerHomePath } from "@/features/auth/provider-status";
import { unverifiedEmail, useSignIn } from "@/features/auth/use-sign-in";
import { clearFieldError, splitApiErrors } from "@/lib/api/form-errors";
import type { FieldErrors } from "@/lib/api/client";
import { cn } from "@/lib/utils";

const knownErrorFields = ["email", "password"] as const;

export function SigninForm() {
  const router = useRouter();
  const signIn = useSignIn();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [serverErrors, setServerErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setServerErrors({});

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      const result = await signIn.mutateAsync({ email, password });
      router.push(providerHomePath(result.completed_steps));
    } catch (error) {
      const pendingEmail = unverifiedEmail(error);
      if (pendingEmail) {
        const params = new URLSearchParams({ email: pendingEmail });
        router.push(`/auth/verify-email?${params.toString()}`);
        return;
      }

      const { fieldErrors, formError: nextFormError } = splitApiErrors(
        error,
        knownErrorFields,
        "Could not sign you in. Check your connection and try again.",
      );
      setServerErrors(fieldErrors);
      setFormError(nextFormError);
    }
  }

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold tracking-tight text-healiu-dark-dark">
        Sign In
      </h1>
      <p className="mt-2 text-sm text-healiu-dark">
        Sign in to enjoy the features of Khoren
      </p>

      <Button
        type="button"
        variant="outline"
        className="mt-8 h-11 w-full gap-2 rounded-xl border-border bg-white text-healiu-dark-dark hover:bg-healiu-neutral-light"
      >
        Continue with Google
        <GoogleIcon />
      </Button>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-white px-3 text-healiu-dark">or</span>
        </div>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <FloatingField
          id="email"
          label="Email"
          type="email"
          placeholder="Enter email"
          autoComplete="email"
          required
          error={serverErrors.email?.[0]}
          onChange={() =>
            setServerErrors((current) => clearFieldError(current, "email"))
          }
        />
        <FloatingField
          id="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          autoComplete="current-password"
          required
          error={serverErrors.password?.[0]}
          onChange={() =>
            setServerErrors((current) => clearFieldError(current, "password"))
          }
          trailing={
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((value) => !value)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-healiu-dark hover:text-healiu-dark-dark"
            >
              {showPassword ? (
                <Eye className="size-4" />
              ) : (
                <EyeOff className="size-4" />
              )}
            </button>
          }
        />

        <Link
          href="/auth/forgot-password"
          className="inline-block text-sm font-semibold text-healiu-blue hover:text-healiu-blue-hover"
        >
          Forgot Password?
        </Link>

        {formError ? (
          <p className="text-sm text-red-500" role="alert">
            {formError}
          </p>
        ) : null}

        <Button
          type="submit"
          className={cn(ctaPrimaryClassName, "h-11 w-full rounded-xl")}
          style={ctaPrimaryStyle}
          disabled={signIn.isPending}
        >
          {signIn.isPending ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-healiu-dark">
        Don&apos;t have an account yet?{" "}
        <Link
          href="/auth/sign-up"
          className="font-semibold text-healiu-dark-dark hover:text-healiu-blue"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
}

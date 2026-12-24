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
import { useSignUp } from "@/features/auth/use-sign-up";
import { clearFieldError, splitApiErrors } from "@/lib/api/form-errors";
import type { FieldErrors } from "@/lib/api/client";
import { cn } from "@/lib/utils";

const knownErrorFields = [
  "email",
  "password",
  "password_confirmation",
  "terms",
] as const;

export function SignupForm() {
  const router = useRouter();
  const signUp = useSignUp();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [serverErrors, setServerErrors] = useState<FieldErrors>({});
  const passwordsMismatch =
    confirmPassword.length > 0 && confirmPassword !== password;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setServerErrors({});

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();

    if (password !== confirmPassword) {
      setServerErrors({
        password_confirmation: ["Password doesn't match!"],
      });
      return;
    }

    try {
      const result = await signUp.mutateAsync({
        email,
        password,
        password_confirmation: confirmPassword,
        terms: true,
      });
      const params = new URLSearchParams({ email: result.email });
      router.push(`/auth/verify-email?${params.toString()}`);
    } catch (error) {
      const { fieldErrors, formError: nextFormError } = splitApiErrors(
        error,
        knownErrorFields,
        "Could not create your account. Check your connection and try again.",
      );
      setServerErrors(fieldErrors);
      setFormError(nextFormError);
    }
  }

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold tracking-tight text-healiu-dark-dark">
        Sign up
      </h1>
      <p className="mt-2 text-sm text-healiu-dark">
        Sign up to enjoy the features of Khoren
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
          label="Create Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          autoComplete="new-password"
          required
          value={password}
          error={serverErrors.password?.[0]}
          onChange={(value) => {
            setPassword(value);
            setServerErrors((current) => clearFieldError(current, "password"));
          }}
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
        <FloatingField
          id="confirm-password"
          name="password_confirmation"
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Enter password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          error={
            passwordsMismatch
              ? "Password doesn't match"
              : serverErrors.password_confirmation?.[0]
          }
          onChange={(value) => {
            setConfirmPassword(value);
            setServerErrors((current) =>
              clearFieldError(current, "password_confirmation"),
            );
          }}
          trailing={
            <button
              type="button"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              onClick={() => setShowConfirmPassword((value) => !value)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-healiu-dark hover:text-healiu-dark-dark"
            >
              {showConfirmPassword ? (
                <Eye className="size-4" />
              ) : (
                <EyeOff className="size-4" />
              )}
            </button>
          }
        />

        <div>
          <label className="flex items-center gap-2.5 text-sm text-healiu-dark">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => {
                setAgreed(event.target.checked);
                setServerErrors((current) => clearFieldError(current, "terms"));
              }}
              className="size-4 rounded border-border accent-healiu-blue"
            />
            I Agree the terms and conditions
          </label>
          {serverErrors.terms?.[0] ? (
            <p className="mt-1.5 text-xs text-red-500">{serverErrors.terms[0]}</p>
          ) : null}
        </div>

        {formError ? (
          <p className="text-sm text-red-500" role="alert">
            {formError}
          </p>
        ) : null}

        <Button
          type="submit"
          className={cn(ctaPrimaryClassName, "h-11 w-full rounded-xl")}
          style={ctaPrimaryStyle}
          disabled={!agreed || signUp.isPending || passwordsMismatch}
        >
          {signUp.isPending ? "Signing up..." : "Sign Up"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-healiu-dark">
        Already have an account?{" "}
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

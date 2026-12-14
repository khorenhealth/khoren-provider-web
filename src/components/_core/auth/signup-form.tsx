"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

import { FloatingField, GoogleIcon } from "@/components/_core/auth/auth-fields";
import { Button } from "@/components/ui/button";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import { cn } from "@/lib/utils";

export function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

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

      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <FloatingField
          id="email"
          label="Email"
          type="email"
          placeholder="Enter email"
          autoComplete="email"
        />
        <FloatingField
          id="password"
          label="Create Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          autoComplete="new-password"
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
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Enter password"
          autoComplete="new-password"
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

        <label className="flex items-center gap-2.5 text-sm text-healiu-dark">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
            className="size-4 rounded border-border accent-healiu-blue"
          />
          I Agree the terms and conditions
        </label>

        <Button
          type="submit"
          className={cn(ctaPrimaryClassName, "h-11 w-full rounded-xl")}
          style={ctaPrimaryStyle}
          disabled={!agreed}
        >
          Sign Up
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

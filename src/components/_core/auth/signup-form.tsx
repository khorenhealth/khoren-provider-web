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
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="w-full rounded-tl-3xl rounded-tr-3xl bg-white p-6 shadow-[0_12px_40px_rgba(11,105,201,0.1)] sm:p-8">
      <h1 className="text-3xl font-bold tracking-tight text-healiu-dark-dark">
        Sign up
      </h1>
      <p className="mt-2 text-sm text-healiu-dark">
        Sign up to enjoy the features of Khoren
      </p>

      <Button
        type="button"
        variant="outline"
        className="mt-6 h-11 w-full gap-2 rounded-xl border-border bg-white text-healiu-dark-dark hover:bg-healiu-neutral-light"
      >
        <GoogleIcon />
        Continue with Google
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
          id="name"
          label="Your Name"
          placeholder="John Markton"
          autoComplete="name"
        />
        <FloatingField
          id="email"
          label="Email"
          type="email"
          placeholder="Youremail@mail.com"
          autoComplete="email"
        />
        <FloatingField
          id="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="••••••••••••"
          autoComplete="new-password"
          trailing={
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((value) => !value)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-healiu-dark hover:text-healiu-dark-dark"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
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
          Sign up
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

"use client";

import { FloatingField } from "@/components/_core/auth/auth-fields";
import { Button } from "@/components/ui/button";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import { cn } from "@/lib/utils";

export function ForgotPasswordForm() {
  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold tracking-tight text-healiu-dark-dark">
        Forgot password?
      </h1>
      <p className="mt-2 text-sm text-healiu-dark">
        Enter your email address to reset your password
      </p>

      <form
        className="mt-8 space-y-5"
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

        <Button
          type="submit"
          className={cn(ctaPrimaryClassName, "h-11 w-full rounded-xl")}
          style={ctaPrimaryStyle}
        >
          Continue
        </Button>
      </form>
    </div>
  );
}

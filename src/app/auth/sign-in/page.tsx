import Link from "next/link";

import { SigninForm } from "@/components/_core/auth/signin-form";
import { SigninShowcase } from "@/components/_core/auth/signin-showcase";

export default function SignInPage() {
  return (
    <main className="grid min-h-dvh bg-white lg:grid-cols-2">
      <section className="flex flex-col px-6 py-8 sm:px-10 lg:px-16">
        <Link href="/" className="shrink-0 self-start" aria-label="Khoren">
          {/* The logo asset is white, so it is used as a mask to render it in brand blue. */}
          <span
            className="block h-10 w-[113px] bg-healiu-blue"
            style={{
              maskImage: "url(/images/svgs/khoren-logo.svg)",
              maskSize: "contain",
              maskRepeat: "no-repeat",
            }}
          />
        </Link>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">
            <SigninForm />
          </div>
        </div>
      </section>

      <section className="hidden lg:block">
        <SigninShowcase />
      </section>
    </main>
  );
}

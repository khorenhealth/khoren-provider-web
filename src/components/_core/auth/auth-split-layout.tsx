import type { ReactNode } from "react";
import Link from "next/link";

export function AuthSplitLayout({
  children,
  panel,
}: {
  children: ReactNode;
  panel: ReactNode;
}) {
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

        <div className="flex flex-1 items-start justify-start pt-[12vh] pb-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </section>

      <section className="hidden lg:block">{panel}</section>
    </main>
  );
}

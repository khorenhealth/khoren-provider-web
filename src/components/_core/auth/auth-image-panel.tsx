import type { ReactNode } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

export function AuthImageFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="h-full bg-healiu-blue-dark p-6 xl:p-8"
      style={{
        backgroundImage:
          "linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative h-full overflow-hidden bg-healiu-blue-light">
        {children}
      </div>
    </div>
  );
}

export function AuthCaptionCard({
  title,
  description,
  iconSrc,
  iconClassName,
  children,
}: {
  title: string;
  description: string;
  iconSrc: string;
  iconClassName: string;
  children?: ReactNode;
}) {
  return (
    <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/30 bg-healiu-dark-dark/35 p-5 text-white shadow-lg backdrop-blur-md">
      <p className="text-xl font-semibold tracking-tight">{title}</p>
      <p className="mt-1.5 text-sm text-white/85">{description}</p>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div>{children}</div>
        <span aria-hidden className={cn("relative block shrink-0", iconClassName)}>
          <Image
            src={iconSrc}
            alt=""
            fill
            className="object-contain"
            sizes="70px"
          />
        </span>
      </div>
    </div>
  );
}

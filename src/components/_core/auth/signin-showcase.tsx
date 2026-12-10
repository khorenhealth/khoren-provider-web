"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

const slides = [
  {
    image: "/images/pngs/show-case-1.png",
    alt: "Smiling doctor in a white coat holding patient notes",
    title: "Welcome to Khoren",
    description:
      "Create your profile and connect with patients looking for your expertise.",
  },
  {
    image: "/images/pngs/show-case-2.png",
    alt: "Nurse in scrubs holding a clipboard",
    title: "Your Expertise. More Accessible.",
    description:
      "Join Khoren and make your healthcare services more accessible to patients.",
  },
  {
    image: "/images/pngs/show-case-3.png",
    alt: "Doctor reviewing notes with a patient in a hospital bed",
    title: "Be Where Patients Need You",
    description:
      "Build your professional presence and help patients discover the care you provide.",
  },
];

const slideIntervalMs = 5000;

export function SigninShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((index) => (index + 1) % slides.length);
    }, slideIntervalMs);
    return () => clearInterval(timer);
  }, [active]);

  const slide = slides[active];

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
        {slides.map((item, index) => (
          <Image
            key={item.image}
            src={item.image}
            alt={item.alt}
            fill
            priority={index === 0}
            aria-hidden={index !== active}
            className={cn(
              "object-cover object-top transition-opacity duration-700",
              index === active ? "opacity-100" : "opacity-0",
            )}
            sizes="50vw"
          />
        ))}

        <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/30 bg-healiu-dark-dark/35 p-5 text-white shadow-lg backdrop-blur-md">
          <p className="text-xl font-semibold tracking-tight">{slide.title}</p>
          <p className="mt-1.5 text-sm text-white/85">{slide.description}</p>

          <div className="mt-5 flex items-end justify-between gap-4">
            <div className="flex items-center gap-1.5">
              {slides.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Show slide ${index + 1}`}
                  onClick={() => setActive(index)}
                  className={cn(
                    "h-1 w-7 rounded-full transition-colors duration-500",
                    index <= active ? "bg-healiu-green" : "bg-white/30",
                  )}
                />
              ))}
            </div>

            {/* handshake.svg is peach in the file; masking lets it render in brand green like the design. */}
            <span
              aria-hidden
              className="block h-12 w-[70px] shrink-0 bg-healiu-green"
              style={{
                maskImage: "url(/images/svgs/handshake.svg)",
                maskSize: "contain",
                maskRepeat: "no-repeat",
                maskPosition: "center",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

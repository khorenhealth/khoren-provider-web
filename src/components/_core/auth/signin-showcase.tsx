"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import {
  AuthCaptionCard,
  AuthImageFrame,
} from "@/components/_core/auth/auth-image-panel";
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
    <AuthImageFrame>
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

      <AuthCaptionCard
        title={slide.title}
        description={slide.description}
        iconSrc="/images/svgs/handshake.svg"
        iconClassName="h-12 w-[70px]"
      >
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
      </AuthCaptionCard>
    </AuthImageFrame>
  );
}

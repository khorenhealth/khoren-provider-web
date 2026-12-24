"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, ChevronDown, CloudUpload } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import { DASHBOARD_PATH, SIGN_IN_PATH } from "@/features/auth/provider-status";
import { useLogout } from "@/features/auth/use-logout";
import { useAuthStore } from "@/stores/auth";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Personal Information" },
  { id: 2, title: "Professional Information" },
  { id: 3, title: "Professional Verification" },
  { id: 4, title: "Services & Expertise" },
  { id: 5, title: "Availability & Scheduling" },
  { id: 6, title: "Payment Information" },
  { id: 7, title: "Profile Review & Submission" },
] as const;

const genders = ["Female", "Male", "Prefer not to say"] as const;
const photoMaxBytes = 2 * 1024 * 1024;
const documentMaxBytes = 5 * 1024 * 1024;

const fieldClassName =
  "h-12 w-full rounded-xl border border-[#E6E8EC] bg-white px-4 text-sm text-healiu-dark-dark outline-none transition-colors placeholder:text-healiu-dark-lighter focus:border-healiu-blue";

type ProfileDraft = {
  name: string;
  gender: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  photoName: string;
  ninName: string;
  profession: string;
  specialty: string;
  experience: string;
  licenseNumber: string;
  bio: string;
  licenseName: string;
  services: string;
  availability: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
};

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="absolute -top-2.5 left-3 z-10 bg-white px-1.5 text-xs font-medium text-healiu-dark"
    >
      {children}
    </label>
  );
}

function UploadTile({
  id,
  title,
  hint,
  fileName,
  error,
  compact = false,
  onFile,
}: {
  id: string;
  title: string;
  hint: string;
  fileName: string;
  error?: string;
  compact?: boolean;
  onFile: (file: File | undefined) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl bg-[#EAF3FC] px-4 text-center",
          compact ? "min-h-[132px]" : "min-h-[120px]",
        )}
      >
        <CloudUpload className="size-6 text-healiu-blue" />
        <span className="mt-2 text-sm font-semibold text-healiu-blue">
          {fileName || title}
        </span>
        <span className="mt-1 text-xs leading-4 text-healiu-dark-lighter">
          {hint}
        </span>
      </label>
      <input
        id={id}
        type="file"
        accept="image/png,image/jpeg"
        className="sr-only"
        onChange={(event) => onFile(event.target.files?.[0])}
      />
      {error ? (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ProfileSetup() {
  const router = useRouter();
  const logout = useLogout();
  const accountName = useAuthStore((state) => state.user?.name) ?? "";
  const [step, setStep] = useState(1);
  const [formError, setFormError] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [ninError, setNinError] = useState<string | null>(null);
  const [licenseError, setLicenseError] = useState<string | null>(null);
  const [draft, setDraft] = useState<ProfileDraft>({
    name: accountName,
    gender: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    photoName: "",
    ninName: "",
    profession: "",
    specialty: "",
    experience: "",
    licenseNumber: "",
    bio: "",
    licenseName: "",
    services: "",
    availability: "",
    bankName: "",
    accountName: "",
    accountNumber: "",
  });

  const currentStep = steps[step - 1];
  const nameValue = draft.name || accountName;
  const reviewRows = useMemo(
    () => [
      ["Name", nameValue],
      ["Gender", draft.gender],
      ["Phone", draft.phone ? `+234 ${draft.phone}` : ""],
      ["Date of birth", draft.dateOfBirth],
      ["Residential address", draft.address],
      ["Profession", draft.profession],
      ["Specialty", draft.specialty],
      ["Services", draft.services],
      ["Availability", draft.availability],
      ["Bank", draft.bankName],
      ["Account name", draft.accountName],
      ["Account number", draft.accountNumber],
    ],
    [draft, nameValue],
  );

  function update<K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setFormError(null);
  }

  function readImage(
    file: File | undefined,
    maxBytes: number,
    setError: (message: string | null) => void,
  ) {
    if (!file) return null;
    if (file.type !== "image/png" && file.type !== "image/jpeg") {
      setError("Use a PNG or JPEG image.");
      return null;
    }
    if (file.size > maxBytes) {
      setError(`File must be ${Math.round(maxBytes / (1024 * 1024))} MB or smaller.`);
      return null;
    }
    setError(null);
    return file.name;
  }

  function validateCurrentStep() {
    if (step === 1) {
      if (!nameValue.trim()) return "Enter your full name.";
      if (!draft.gender) return "Select your gender.";
      if (!draft.phone.trim()) return "Enter your phone number.";
      if (!draft.dateOfBirth) return "Enter your date of birth.";
      if (!draft.address.trim()) return "Enter your residential address.";
      if (!draft.ninName) return "Upload your NIN.";
    }
    if (step === 2) {
      if (!draft.profession.trim()) return "Enter your profession.";
      if (!draft.specialty.trim()) return "Enter your specialty.";
    }
    if (step === 3 && !draft.licenseName) return "Upload your professional license.";
    if (step === 4 && !draft.services.trim()) return "Enter the services you offer.";
    if (step === 5 && !draft.availability.trim()) {
      return "Enter your availability.";
    }
    if (step === 6) {
      if (!draft.bankName.trim()) return "Enter your bank name.";
      if (!draft.accountName.trim()) return "Enter the account name.";
      if (!draft.accountNumber.trim()) return "Enter the account number.";
    }
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = validateCurrentStep();
    if (error) {
      setFormError(error);
      return;
    }

    if (step < steps.length) {
      setStep((current) => current + 1);
      return;
    }

    useAuthStore.getState().setCompletedSteps(steps.map((item) => item.id));
    router.push(DASHBOARD_PATH);
  }

  function handleHeaderBack() {
    setFormError(null);
    if (step > 1) {
      setStep((current) => current - 1);
      return;
    }

    logout.mutate(undefined, {
      onSettled: () => {
        router.replace(SIGN_IN_PATH);
      },
    });
  }

  return (
    <div className="min-h-dvh bg-white">
      <header className="px-6 pt-6 sm:px-10 lg:px-12">
        <Image
          src="/images/svgs/khoren-logo.svg"
          alt="Khoren"
          width={135}
          height={48}
          className="h-10 w-auto"
          loading="eager"
        />
        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            aria-label={step > 1 ? "Go to previous step" : "Sign out"}
            onClick={handleHeaderBack}
            disabled={logout.isPending}
            className="flex size-9 items-center justify-center rounded-full bg-[#F2F4F7] text-healiu-dark transition-colors hover:bg-[#E8EEF5] disabled:opacity-60"
          >
            <ArrowLeft className="size-4" />
          </button>
          <h1 className="text-[22px] font-bold tracking-tight text-healiu-blue">
            Set Your Profile
          </h1>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 lg:flex-row lg:gap-12 lg:px-8 lg:py-10">
      <aside className="w-full shrink-0 lg:w-[240px]">
        <ol className="space-y-4">
          {steps.map((item) => {
            const complete = item.id < step;
            const active = item.id === step;

            return (
              <li key={item.id} className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full text-[11px] font-semibold",
                    complete && "bg-healiu-blue text-white",
                    active && "bg-healiu-blue text-white",
                    !complete && !active && "bg-[#E8EEF5] text-healiu-dark-lighter",
                  )}
                >
                  {complete ? <Check className="size-3.5" /> : item.id}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    active || complete
                      ? "font-semibold text-healiu-blue"
                      : "text-healiu-dark-lighter",
                  )}
                >
                  {item.title}
                </span>
              </li>
            );
          })}
        </ol>
      </aside>

      <section className="min-w-0 flex-1">
        <h2 className="text-[28px] font-bold tracking-tight text-healiu-blue">
          {step === 1 ? "Tell us about yourself" : currentStep.title}
        </h2>
        <p className="mt-1 text-sm text-healiu-dark-lighter">
          {step === 1
            ? "We use these details to know you better"
            : "Complete this step to continue setting up your provider profile."}
        </p>

        <form className="mt-8 max-w-xl space-y-5" onSubmit={handleSubmit}>
          {step === 1 ? (
            <>
              <div className="grid gap-5 sm:grid-cols-[132px_minmax(0,1fr)]">
                <UploadTile
                  id="photo"
                  title="Upload photo"
                  hint="PNG, jpeg (max 2mb)"
                  fileName={draft.photoName}
                  error={photoError ?? undefined}
                  compact
                  onFile={(file) => {
                    const name = readImage(file, photoMaxBytes, setPhotoError);
                    if (name) update("photoName", name);
                  }}
                />
                <div className="space-y-5">
                  <div className="relative">
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                    <input
                      id="name"
                      value={nameValue}
                      onChange={(event) => update("name", event.target.value)}
                      placeholder="Full Name"
                      className={fieldClassName}
                    />
                  </div>
                  <div className="relative">
                    <FieldLabel htmlFor="gender">Gender</FieldLabel>
                    <select
                      id="gender"
                      value={draft.gender}
                      onChange={(event) => update("gender", event.target.value)}
                      className={cn(fieldClassName, "appearance-none pr-10")}
                    >
                      <option value="">Select</option>
                      {genders.map((gender) => (
                        <option key={gender} value={gender}>
                          {gender}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-healiu-dark-lighter" />
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="relative">
                  <FieldLabel htmlFor="phone">Phone No.</FieldLabel>
                  <div className="flex h-12 overflow-hidden rounded-xl border border-[#E6E8EC] focus-within:border-healiu-blue">
                    <span className="flex items-center gap-1.5 border-r border-[#E6E8EC] px-3 text-sm text-healiu-dark-dark">
                      <span aria-hidden>🇳🇬</span>
                      +234
                      <ChevronDown className="size-3.5 text-healiu-dark-lighter" />
                    </span>
                    <input
                      id="phone"
                      value={draft.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      placeholder=""
                      inputMode="tel"
                      className="min-w-0 flex-1 px-3 text-sm outline-none"
                    />
                  </div>
                </div>
                <div className="relative">
                  <FieldLabel htmlFor="dob">D.O.B</FieldLabel>
                  <input
                    id="dob"
                    type="date"
                    value={draft.dateOfBirth}
                    onChange={(event) => update("dateOfBirth", event.target.value)}
                    className={fieldClassName}
                  />
                </div>
              </div>

              <div className="relative">
                <FieldLabel htmlFor="address">Residential address</FieldLabel>
                <input
                  id="address"
                  value={draft.address}
                  onChange={(event) => update("address", event.target.value)}
                  placeholder="Enter"
                  className={fieldClassName}
                />
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-healiu-dark-dark">
                  Means of Identification
                </p>
                <UploadTile
                  id="nin"
                  title="Upload NIN"
                  hint="PNG, jpeg (max 5mb)"
                  fileName={draft.ninName}
                  error={ninError ?? undefined}
                  onFile={(file) => {
                    const name = readImage(file, documentMaxBytes, setNinError);
                    if (name) update("ninName", name);
                  }}
                />
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div className="relative">
                <FieldLabel htmlFor="profession">Profession</FieldLabel>
                <input
                  id="profession"
                  value={draft.profession}
                  onChange={(event) => update("profession", event.target.value)}
                  placeholder="e.g. Physiotherapist"
                  className={fieldClassName}
                />
              </div>
              <div className="relative">
                <FieldLabel htmlFor="specialty">Specialty</FieldLabel>
                <input
                  id="specialty"
                  value={draft.specialty}
                  onChange={(event) => update("specialty", event.target.value)}
                  placeholder="Enter specialty"
                  className={fieldClassName}
                />
              </div>
              <div className="relative">
                <FieldLabel htmlFor="experience">Years of experience</FieldLabel>
                <input
                  id="experience"
                  value={draft.experience}
                  onChange={(event) => update("experience", event.target.value)}
                  placeholder="Enter years"
                  className={fieldClassName}
                />
              </div>
              <div className="relative">
                <FieldLabel htmlFor="licenseNumber">License number</FieldLabel>
                <input
                  id="licenseNumber"
                  value={draft.licenseNumber}
                  onChange={(event) => update("licenseNumber", event.target.value)}
                  placeholder="Enter license number"
                  className={fieldClassName}
                />
              </div>
              <div className="relative">
                <FieldLabel htmlFor="bio">Bio</FieldLabel>
                <textarea
                  id="bio"
                  value={draft.bio}
                  onChange={(event) => update("bio", event.target.value)}
                  placeholder="Tell patients about your practice"
                  className="min-h-28 w-full rounded-xl border border-[#E6E8EC] bg-white px-4 py-3 text-sm outline-none placeholder:text-healiu-dark-lighter focus:border-healiu-blue"
                />
              </div>
            </>
          ) : null}

          {step === 3 ? (
            <UploadTile
              id="license"
              title="Upload professional license"
              hint="PNG, jpeg (max 5mb)"
              fileName={draft.licenseName}
              error={licenseError ?? undefined}
              onFile={(file) => {
                const name = readImage(file, documentMaxBytes, setLicenseError);
                if (name) update("licenseName", name);
              }}
            />
          ) : null}

          {step === 4 ? (
            <div className="relative">
              <FieldLabel htmlFor="services">Services</FieldLabel>
              <textarea
                id="services"
                value={draft.services}
                onChange={(event) => update("services", event.target.value)}
                placeholder="List the services you offer"
                className="min-h-28 w-full rounded-xl border border-[#E6E8EC] bg-white px-4 py-3 text-sm outline-none placeholder:text-healiu-dark-lighter focus:border-healiu-blue"
              />
            </div>
          ) : null}

          {step === 5 ? (
            <div className="relative">
              <FieldLabel htmlFor="availability">Availability</FieldLabel>
              <textarea
                id="availability"
                value={draft.availability}
                onChange={(event) => update("availability", event.target.value)}
                placeholder="e.g. Monday to Friday, 9:00 AM - 5:00 PM"
                className="min-h-28 w-full rounded-xl border border-[#E6E8EC] bg-white px-4 py-3 text-sm outline-none placeholder:text-healiu-dark-lighter focus:border-healiu-blue"
              />
            </div>
          ) : null}

          {step === 6 ? (
            <>
              <div className="relative">
                <FieldLabel htmlFor="bankName">Bank name</FieldLabel>
                <input
                  id="bankName"
                  value={draft.bankName}
                  onChange={(event) => update("bankName", event.target.value)}
                  placeholder="Enter bank name"
                  className={fieldClassName}
                />
              </div>
              <div className="relative">
                <FieldLabel htmlFor="accountName">Account name</FieldLabel>
                <input
                  id="accountName"
                  value={draft.accountName}
                  onChange={(event) => update("accountName", event.target.value)}
                  placeholder="Enter account name"
                  className={fieldClassName}
                />
              </div>
              <div className="relative">
                <FieldLabel htmlFor="accountNumber">Account number</FieldLabel>
                <input
                  id="accountNumber"
                  value={draft.accountNumber}
                  onChange={(event) => update("accountNumber", event.target.value)}
                  placeholder="Enter account number"
                  className={fieldClassName}
                />
              </div>
            </>
          ) : null}

          {step === 7 ? (
            <dl className="space-y-3 rounded-2xl border border-[#E6E8EC] p-5">
              {reviewRows.map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-4">
                  <dt className="text-sm text-healiu-dark">{label}</dt>
                  <dd className="text-right text-sm font-medium text-healiu-dark-dark">
                    {value || "—"}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {formError ? (
            <p className="text-sm text-red-500" role="alert">
              {formError}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            {step > 1 ? (
              <Button
                type="button"
                variant="outline"
                className="h-12 rounded-xl px-6"
                onClick={() => {
                  setFormError(null);
                  setStep((current) => current - 1);
                }}
              >
                Back
              </Button>
            ) : null}
            <Button
              type="submit"
              className={cn(ctaPrimaryClassName, "h-12 flex-1 rounded-xl")}
              style={ctaPrimaryStyle}
            >
              {step === steps.length ? "Submit profile" : "Save & Continue"}
            </Button>
          </div>
        </form>
      </section>
      </div>
    </div>
  );
}

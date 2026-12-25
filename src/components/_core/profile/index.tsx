"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  ctaPrimaryClassName,
  ctaPrimaryStyle,
} from "@/components/_core/shared/cta-button-styles";
import { PersonalInfo } from "@/components/_core/profile/personal-info";
import { ProfessionalInfo } from "@/components/_core/profile/professional-info";
import { ProfessionalVerification } from "@/components/_core/profile/professional-verification";
import { ServicesExpertise } from "@/components/_core/profile/services-expertise";
import { AvailabilityScheduling } from "@/components/_core/profile/availability-scheduling";
import { PaymentInformation } from "@/components/_core/profile/payment-information";
import { ProfileReview } from "@/components/_core/profile/profile-review";
import {
  DASHBOARD_PATH,
  PROFILE_PATH,
  SIGN_IN_PATH,
} from "@/features/auth/provider-status";
import { useLogout } from "@/features/auth/use-logout";
import { useAuthStore } from "@/stores/auth";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Personal Information", slug: "personal-information" },
  { id: 2, title: "Professional Information", slug: "professional-information" },
  { id: 3, title: "Professional Verification", slug: "professional-verification" },
  { id: 4, title: "Services & Expertise", slug: "services-expertise" },
  { id: 5, title: "Availability & Scheduling", slug: "availability-scheduling" },
  { id: 6, title: "Payment Information", slug: "payment-information" },
  { id: 7, title: "Profile Review & Submission", slug: "profile-review" },
] as const;

function profileStepHref(step: number, editStep?: number) {
  const lastSection = editStep ? steps.length : step;
  const query: string[] = steps
    .filter((item) => item.id <= lastSection)
    .map((item) => item.slug);

  if (editStep) {
    query.push(`edit=${steps[editStep - 1].slug}`);
  }

  return `${PROFILE_PATH}?${query.join("&")}`;
}

function readProfileStep(searchParams: {
  has: (name: string) => boolean;
  get: (name: string) => string | null;
}) {
  const editSlug = searchParams.get("edit");
  const editStep = steps.find((item) => item.slug === editSlug)?.id;
  const reachedStep =
    steps.reduce(
      (current, item) => (searchParams.has(item.slug) ? item.id : current),
      0,
    ) || 1;

  return {
    step: editStep ?? reachedStep,
    editingFromReview: Boolean(editStep),
  };
}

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
  qualification: string;
  institution: string;
  graduationYear: string;
  licenseNumber: string;
  licensingAuthority: string;
  licenseExpiry: string;
  governmentId: string;
  bio: string;
  licenseName: string;
  certificateName: string;
  services: string;
  patientCategory: string;
  consultationType: string;
  countryOfPractice: string;
  cityOrRegion: string;
  employmentStatus: string;
  currentEmployment: string;
  workingDays: string;
  availableHours: string;
  emergencyAvailability: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
};

export function ProfileSetup() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const logout = useLogout();
  const accountName = useAuthStore((state) => state.user?.name) ?? "";
  const { step, editingFromReview } = readProfileStep(searchParams);
  const [confirmed, setConfirmed] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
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
    qualification: "",
    institution: "",
    graduationYear: "",
    licenseNumber: "",
    licensingAuthority: "",
    licenseExpiry: "",
    governmentId: "",
    bio: "",
    licenseName: "",
    certificateName: "",
    services: "",
    patientCategory: "",
    consultationType: "",
    countryOfPractice: "",
    cityOrRegion: "",
    employmentStatus: "",
    currentEmployment: "",
    workingDays: "",
    availableHours: "",
    emergencyAvailability: "",
    bankName: "",
    accountName: "",
    accountNumber: "",
  });

  const currentStep = steps[step - 1];
  const nameValue = draft.name || accountName;

  useEffect(() => {
    const expected = profileStepHref(
      editingFromReview ? steps.length : step,
      editingFromReview ? step : undefined,
    );
    const expectedQuery = expected.slice(expected.indexOf("?") + 1);
    const currentQuery: string[] = steps
      .filter((item) => searchParams.has(item.slug))
      .map((item) => item.slug);
    const editSlug = searchParams.get("edit");
    if (editSlug) currentQuery.push(`edit=${editSlug}`);

    if (currentQuery.join("&") !== expectedQuery) {
      router.replace(expected, { scroll: false });
    }
  }, [editingFromReview, router, searchParams, step]);

  function goToStep(nextStep: number, editStep?: number) {
    setFormError(null);
    router.push(profileStepHref(nextStep, editStep), { scroll: false });
  }

  function update<K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setFormError(null);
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
      if (!draft.profession) return "Select your healthcare profession.";
      if (!draft.specialty) return "Select your specialisation.";
      if (!draft.experience) return "Select your years of experience.";
      if (!draft.qualification) return "Select your qualifications.";
      if (!draft.institution.trim()) return "Enter the institution you attended.";
      if (!draft.graduationYear) return "Select your graduation year.";
      if (!draft.bio.trim()) return "Enter your professional bio.";
    }
    if (step === 3) {
      if (!draft.licenseNumber.trim()) return "Enter your professional licence number.";
      if (!draft.licensingAuthority) return "Select your licensing authority.";
      if (!draft.licenseExpiry) return "Select your licence expiration date.";
      if (!draft.governmentId) return "Select your government-issued identification.";
      if (!draft.licenseName) return "Upload your professional licence.";
      if (!draft.certificateName) return "Upload your certificates.";
    }
    if (step === 4) {
      if (!draft.services) return "Select the services you offer.";
      if (!draft.patientCategory) return "Select the patient categories you see.";
      if (!draft.consultationType) return "Select your consultation types.";
      if (!draft.countryOfPractice) return "Select your country of practice.";
      if (!draft.cityOrRegion) return "Select your city or region.";
      if (!draft.employmentStatus) return "Select your employment status.";
      if (!draft.currentEmployment.trim()) {
        return "Enter your current place of employment.";
      }
    }
    if (step === 5) {
      if (!draft.workingDays) return "Select your working days.";
      if (!draft.availableHours) return "Select your available hours.";
      if (!draft.emergencyAvailability) {
        return "Select your emergency availability.";
      }
    }
    if (step === 6) {
      if (!draft.bankName.trim()) return "Enter your bank name.";
      if (!draft.accountName.trim()) return "Enter the account name.";
      if (!draft.accountNumber.trim()) return "Enter the account number.";
    }
    if (step === 7 && !confirmed) {
      return "Confirm that your information is accurate.";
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

    if (editingFromReview) {
      goToStep(steps.length);
      return;
    }

    if (step < steps.length) {
      goToStep(step + 1);
      return;
    }

    useAuthStore.getState().setCompletedSteps(steps.map((item) => item.id));
    router.push(DASHBOARD_PATH);
  }

  function handleEdit(nextStep: number) {
    goToStep(steps.length, nextStep);
  }

  function handleStepBack() {
    if (editingFromReview) {
      goToStep(steps.length);
      return;
    }
    goToStep(step - 1);
  }

  function handleHeaderBack() {
    if (editingFromReview) {
      goToStep(steps.length);
      return;
    }
    if (step > 1) {
      goToStep(step - 1);
      return;
    }

    logout.mutate(undefined, {
      onSettled: () => {
        router.replace(SIGN_IN_PATH);
      },
    });
  }

  return (
    <div className="min-h-dvh bg-white px-6 sm:px-10 lg:px-12">
      <header className="pt-6">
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
            aria-label={
              editingFromReview || step > 1 ? "Go to previous step" : "Sign out"
            }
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

      <div className="flex w-full flex-col gap-8 py-8 lg:flex-row lg:gap-12 lg:py-10">
        <aside className="w-full shrink-0 lg:w-[240px]">
          <ol className="flex items-center gap-4 overflow-x-auto pb-1 lg:flex-col lg:items-stretch lg:overflow-visible lg:pb-0">
            {steps.map((item) => {
              const complete = item.id < step;
              const active = item.id === step;

              return (
                <li key={item.id} className="flex shrink-0 items-center gap-3">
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
                      "text-sm whitespace-nowrap",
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
            {step === 1
              ? "Tell us about yourself"
              : step === 2 || step === 3 || step === 4 || step === 5
                ? "Tell us about your practice"
                : step === 6
                  ? "Give us your bank details"
                  : step === 7
                    ? "Completing your profile..."
                    : currentStep.title}
          </h2>
          <p className="mt-1 text-sm text-healiu-dark-lighter">
            {step === 1 || step === 2
              ? "We use these details to know you better"
              : step === 3 || step === 4 || step === 5
                ? "We use these details to tailor the patients you'll see."
                : step === 6
                  ? "We use these details to tailor your payment"
                  : step === 7
                    ? "Your review is your last chance. Please keep in mind that you will not be able to make any changes after you submit."
                    : "Complete this step to continue setting up your provider profile."}
          </p>

          <form className="mt-8 max-w-xl space-y-5" onSubmit={handleSubmit}>
            {step === 1 ? (
              <PersonalInfo
                values={{
                  name: nameValue,
                  gender: draft.gender,
                  phone: draft.phone,
                  dateOfBirth: draft.dateOfBirth,
                  address: draft.address,
                  photoName: draft.photoName,
                  ninName: draft.ninName,
                }}
                onChange={update}
              />
            ) : null}

            {step === 2 ? (
              <ProfessionalInfo
                values={{
                  profession: draft.profession,
                  specialty: draft.specialty,
                  experience: draft.experience,
                  qualification: draft.qualification,
                  institution: draft.institution,
                  graduationYear: draft.graduationYear,
                  bio: draft.bio,
                }}
                onChange={update}
              />
            ) : null}

            {step === 3 ? (
              <ProfessionalVerification
                values={{
                  licenseNumber: draft.licenseNumber,
                  licensingAuthority: draft.licensingAuthority,
                  licenseExpiry: draft.licenseExpiry,
                  governmentId: draft.governmentId,
                  licenseName: draft.licenseName,
                  certificateName: draft.certificateName,
                }}
                onChange={update}
              />
            ) : null}

            {step === 4 ? (
              <ServicesExpertise
                values={{
                  services: draft.services,
                  patientCategory: draft.patientCategory,
                  consultationType: draft.consultationType,
                  countryOfPractice: draft.countryOfPractice,
                  cityOrRegion: draft.cityOrRegion,
                  employmentStatus: draft.employmentStatus,
                  currentEmployment: draft.currentEmployment,
                }}
                onChange={update}
              />
            ) : null}

            {step === 5 ? (
              <AvailabilityScheduling
                values={{
                  workingDays: draft.workingDays,
                  availableHours: draft.availableHours,
                  emergencyAvailability: draft.emergencyAvailability,
                }}
                onChange={update}
              />
            ) : null}

            {step === 6 ? (
              <PaymentInformation
                values={{
                  bankName: draft.bankName,
                  accountName: draft.accountName,
                  accountNumber: draft.accountNumber,
                }}
                onChange={update}
              />
            ) : null}

            {step === 7 ? (
              <ProfileReview
                values={{
                  name: nameValue,
                  gender: draft.gender,
                  phone: draft.phone,
                  dateOfBirth: draft.dateOfBirth,
                  address: draft.address,
                  photoName: draft.photoName,
                  ninName: draft.ninName,
                  profession: draft.profession,
                  specialty: draft.specialty,
                  experience: draft.experience,
                  qualification: draft.qualification,
                  institution: draft.institution,
                  graduationYear: draft.graduationYear,
                  bio: draft.bio,
                  licenseNumber: draft.licenseNumber,
                  licensingAuthority: draft.licensingAuthority,
                  licenseExpiry: draft.licenseExpiry,
                  governmentId: draft.governmentId,
                  licenseName: draft.licenseName,
                  certificateName: draft.certificateName,
                  services: draft.services,
                  patientCategory: draft.patientCategory,
                  consultationType: draft.consultationType,
                  countryOfPractice: draft.countryOfPractice,
                  cityOrRegion: draft.cityOrRegion,
                  employmentStatus: draft.employmentStatus,
                  currentEmployment: draft.currentEmployment,
                  workingDays: draft.workingDays,
                  availableHours: draft.availableHours,
                  emergencyAvailability: draft.emergencyAvailability,
                  bankName: draft.bankName,
                  accountName: draft.accountName,
                  accountNumber: draft.accountNumber,
                }}
                confirmed={confirmed}
                onConfirmedChange={(next) => {
                  setConfirmed(next);
                  setFormError(null);
                }}
                onEdit={handleEdit}
              />
            ) : null}

            {formError ? (
              <p className="text-sm text-red-500" role="alert">
                {formError}
              </p>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row">
              {(step > 1 && step < steps.length) || editingFromReview ? (
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 rounded-xl border-healiu-blue px-8 text-healiu-blue hover:bg-healiu-blue-light hover:text-healiu-blue"
                  onClick={handleStepBack}
                >
                  Back
                </Button>
              ) : null}
              <Button
                type="submit"
                disabled={step === steps.length && !confirmed}
                className={cn(
                  ctaPrimaryClassName,
                  "h-12 flex-1 rounded-xl disabled:opacity-50",
                )}
                style={ctaPrimaryStyle}
              >
                {step === steps.length ? "Complete setup" : "Save & Continue"}
              </Button>
            </div>
            {step === steps.length ? (
              <p className="text-center text-xs text-healiu-dark-lighter">
                By submitting this profile, you confirm that you agree to our
                Terms of Service and Privacy Policy.
              </p>
            ) : null}
          </form>
        </section>
      </div>
    </div>
  );
}

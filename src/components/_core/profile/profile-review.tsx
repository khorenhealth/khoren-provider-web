"use client";

import { Check, Lock } from "lucide-react";

import { cn } from "@/lib/utils";

export type ProfileReviewValues = {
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
  bio: string;
  licenseNumber: string;
  licensingAuthority: string;
  licenseExpiry: string;
  governmentId: string;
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

type ReviewRow = [label: string, value: string];

function formatDisplayDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function ReviewCard({
  title,
  rows,
  onEdit,
}: {
  title: string;
  rows: ReviewRow[];
  onEdit: () => void;
}) {
  return (
    <section className="rounded-2xl border border-[#E6E8EC] px-5 py-4">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold text-healiu-dark-dark">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="text-sm font-medium text-healiu-blue hover:underline"
        >
          Edit
        </button>
      </div>
      <dl className="mt-3 space-y-1.5">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-4">
            <dt className="text-sm text-healiu-dark">{label}</dt>
            <dd className="text-right text-sm font-medium text-healiu-dark-dark">
              {value || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ProfileReview({
  values,
  confirmed,
  onConfirmedChange,
  onEdit,
}: {
  values: ProfileReviewValues;
  confirmed: boolean;
  onConfirmedChange: (confirmed: boolean) => void;
  onEdit: (step: number) => void;
}) {
  return (
    <>
      <div className="flex items-start gap-3 rounded-2xl bg-healiu-blue-light px-4 py-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-healiu-blue">
          <Lock className="size-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-healiu-blue">
            Saving your profile securely
          </p>
          <p className="mt-0.5 text-xs text-healiu-dark">
            Your details are encrypted and used only to complete your profile.
          </p>
        </div>
      </div>

      <ReviewCard
        title="Personal Information"
        onEdit={() => onEdit(1)}
        rows={[
          ["Name", values.name],
          ["Gender", values.gender],
          ["Phone", values.phone ? `+234 ${values.phone}` : ""],
          ["Date of birth", formatDisplayDate(values.dateOfBirth)],
          ["Residential address", values.address],
          ["Photo", values.photoName],
          ["NIN", values.ninName],
        ]}
      />
      <ReviewCard
        title="Professional Information"
        onEdit={() => onEdit(2)}
        rows={[
          ["Profession", values.profession],
          ["Specialisation", values.specialty],
          ["Years of experience", values.experience],
          ["Qualifications", values.qualification],
          ["Institution", values.institution],
          ["Graduation year", values.graduationYear],
          ["Professional bio", values.bio],
        ]}
      />
      <ReviewCard
        title="Professional Verification"
        onEdit={() => onEdit(3)}
        rows={[
          ["Licence number", values.licenseNumber],
          ["Licensing authority", values.licensingAuthority],
          ["Licence expiration", formatDisplayDate(values.licenseExpiry)],
          ["Government ID", values.governmentId],
          ["Professional licence", values.licenseName],
          ["Certificates", values.certificateName],
        ]}
      />
      <ReviewCard
        title="Services & Expertise"
        onEdit={() => onEdit(4)}
        rows={[
          ["Services offered", values.services],
          ["Patient categories", values.patientCategory],
          ["Consultation types", values.consultationType],
          ["Country of practice", values.countryOfPractice],
          ["City or region", values.cityOrRegion],
          ["Employment status", values.employmentStatus],
          ["Current place of employment", values.currentEmployment],
        ]}
      />
      <ReviewCard
        title="Availability & Scheduling"
        onEdit={() => onEdit(5)}
        rows={[
          ["Working days", values.workingDays],
          ["Available hours", values.availableHours],
          ["Emergency availability", values.emergencyAvailability],
        ]}
      />
      <ReviewCard
        title="Payment Information"
        onEdit={() => onEdit(6)}
        rows={[
          ["Bank name", values.bankName],
          ["Account name", values.accountName],
          ["Account number", values.accountNumber],
        ]}
      />

      <label className="flex items-start gap-2.5 text-sm text-healiu-dark">
        <span
          className={cn(
            "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border",
            confirmed
              ? "border-healiu-blue bg-healiu-blue text-white"
              : "border-[#C5CDD8] bg-white",
          )}
        >
          {confirmed ? <Check className="size-3" /> : null}
        </span>
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(event) => onConfirmedChange(event.target.checked)}
          className="sr-only"
        />
        I confirm my information is accurate to the best of my knowledge
      </label>
    </>
  );
}

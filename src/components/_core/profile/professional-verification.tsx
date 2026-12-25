"use client";

import { useState } from "react";

import {
  FieldLabel,
  ProfileDatePicker,
  ProfileSelect,
  UploadTile,
  fieldClassName,
  readProfileDocument,
} from "@/components/_core/profile/personal-info";

const licensingAuthorities = [
  "Medical and Dental Council of Nigeria",
  "Nursing and Midwifery Council of Nigeria",
  "Pharmacists Council of Nigeria",
  "Medical Laboratory Science Council of Nigeria",
  "Radiographers Registration Board of Nigeria",
  "Medical Rehabilitation Therapists Board of Nigeria",
  "Community Health Practitioners Registration Board of Nigeria",
] as const;

const governmentIds = [
  "National Identification Number (NIN)",
  "International passport",
  "Driver's licence",
  "Permanent Voter's Card",
] as const;

const documentMaxBytes = 3 * 1024 * 1024;
const documentAccept = "image/png,image/jpeg,application/pdf";
const documentHint = "PNG, JPEG, PDF (max 3mb)";

export type ProfessionalVerificationValues = {
  licenseNumber: string;
  licensingAuthority: string;
  licenseExpiry: string;
  governmentId: string;
  licenseName: string;
  certificateName: string;
};

export function ProfessionalVerification({
  values,
  onChange,
}: {
  values: ProfessionalVerificationValues;
  onChange: <K extends keyof ProfessionalVerificationValues>(
    key: K,
    value: ProfessionalVerificationValues[K],
  ) => void;
}) {
  const [licenseError, setLicenseError] = useState<string | null>(null);
  const [certificateError, setCertificateError] = useState<string | null>(null);
  const today = new Date();
  const expiryEndMonth = new Date(today.getFullYear() + 20, 11);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <FieldLabel htmlFor="licenseNumber">
            Professional licence number
          </FieldLabel>
          <input
            id="licenseNumber"
            value={values.licenseNumber}
            onChange={(event) => onChange("licenseNumber", event.target.value)}
            placeholder="Enter"
            className={fieldClassName}
          />
        </div>
        <div className="relative">
          <FieldLabel htmlFor="licensingAuthority">Licensing authority</FieldLabel>
          <ProfileSelect
            id="licensingAuthority"
            value={values.licensingAuthority}
            options={licensingAuthorities}
            onChange={(value) => onChange("licensingAuthority", value)}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <FieldLabel htmlFor="licenseExpiry">Licence expiration date</FieldLabel>
          <ProfileDatePicker
            id="licenseExpiry"
            value={values.licenseExpiry}
            placeholder="dd/mm/yyyy"
            icon="calendar"
            disablePast
            startMonth={today}
            endMonth={expiryEndMonth}
            onChange={(value) => onChange("licenseExpiry", value)}
          />
        </div>
        <div className="relative">
          <FieldLabel htmlFor="governmentId">
            Government-issued identification
          </FieldLabel>
          <ProfileSelect
            id="governmentId"
            value={values.governmentId}
            options={governmentIds}
            onChange={(value) => onChange("governmentId", value)}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-healiu-dark-dark">
          Upload professional licence
        </p>
        <UploadTile
          id="license"
          title="Upload professional licence"
          hint={documentHint}
          fileName={values.licenseName}
          error={licenseError ?? undefined}
          accept={documentAccept}
          onFile={(file) => {
            const name = readProfileDocument(
              file,
              documentMaxBytes,
              setLicenseError,
            );
            if (name) onChange("licenseName", name);
          }}
        />
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-healiu-dark-dark">
          Upload certificates
        </p>
        <UploadTile
          id="certificates"
          title="Upload certificates"
          hint={documentHint}
          fileName={values.certificateName}
          error={certificateError ?? undefined}
          accept={documentAccept}
          onFile={(file) => {
            const name = readProfileDocument(
              file,
              documentMaxBytes,
              setCertificateError,
            );
            if (name) onChange("certificateName", name);
          }}
        />
      </div>
    </>
  );
}

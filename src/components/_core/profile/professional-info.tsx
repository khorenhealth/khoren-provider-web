"use client";

import {
  FieldLabel,
  ProfileSelect,
  fieldClassName,
} from "@/components/_core/profile/personal-info";

const professions = [
  "Medical Doctor",
  "Nurse",
  "Midwife",
  "Pharmacist",
  "Physiotherapist",
  "Laboratory Scientist",
  "Radiographer",
  "Dentist",
  "Nutritionist",
  "Caregiver",
] as const;

const specialisationsByProfession: Record<(typeof professions)[number], string[]> =
  {
    "Medical Doctor": [
      "General Practice",
      "Family Medicine",
      "Internal Medicine",
      "Paediatrics",
      "Obstetrics and Gynaecology",
      "Surgery",
    ],
    Nurse: [
      "General Nursing",
      "Community Health",
      "Critical Care",
      "Paediatric Nursing",
      "Home Care",
    ],
    Midwife: ["General Midwifery", "Community Midwifery", "Maternal Health"],
    Pharmacist: [
      "Community Pharmacy",
      "Hospital Pharmacy",
      "Clinical Pharmacy",
    ],
    Physiotherapist: [
      "Orthopaedics",
      "Sports Rehabilitation",
      "Neurology",
      "Paediatrics",
      "Geriatrics",
    ],
    "Laboratory Scientist": [
      "Medical Microbiology",
      "Haematology",
      "Chemical Pathology",
      "Histopathology",
    ],
    Radiographer: ["Diagnostic Radiography", "Ultrasound", "Radiotherapy"],
    Dentist: ["General Dentistry", "Orthodontics", "Oral Surgery", "Periodontics"],
    Nutritionist: ["Clinical Nutrition", "Community Nutrition", "Sports Nutrition"],
    Caregiver: ["Home Care", "Elderly Care", "Disability Support"],
  };

const experienceOptions = [
  "Less than 1 year",
  "1–2 years",
  "3–5 years",
  "6–10 years",
  "More than 10 years",
] as const;

const qualifications = [
  "Certificate",
  "Diploma",
  "Bachelor's degree",
  "Master's degree",
  "Doctorate",
  "Fellowship",
] as const;

const currentYear = new Date().getFullYear();
const graduationYears = Array.from(
  { length: currentYear - 1959 },
  (_, index) => String(currentYear - index),
);

export type ProfessionalInfoValues = {
  profession: string;
  specialty: string;
  experience: string;
  qualification: string;
  institution: string;
  graduationYear: string;
  bio: string;
};

function SelectField({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <ProfileSelect
        id={id}
        value={value}
        options={options}
        onChange={onChange}
      />
    </div>
  );
}

export function ProfessionalInfo({
  values,
  onChange,
}: {
  values: ProfessionalInfoValues;
  onChange: <K extends keyof ProfessionalInfoValues>(
    key: K,
    value: ProfessionalInfoValues[K],
  ) => void;
}) {
  const specialisations =
    values.profession in specialisationsByProfession
      ? specialisationsByProfession[
          values.profession as keyof typeof specialisationsByProfession
        ]
      : [];

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          id="profession"
          label="Healthcare profession"
          value={values.profession}
          options={professions}
          onChange={(value) => {
            onChange("profession", value);
            if (value !== values.profession) onChange("specialty", "");
          }}
        />
        <SelectField
          id="specialty"
          label="Specialisation"
          value={values.specialty}
          options={specialisations}
          onChange={(value) => onChange("specialty", value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          id="experience"
          label="Years of experience"
          value={values.experience}
          options={experienceOptions}
          onChange={(value) => onChange("experience", value)}
        />
        <SelectField
          id="qualification"
          label="Qualifications and certifications"
          value={values.qualification}
          options={qualifications}
          onChange={(value) => onChange("qualification", value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <FieldLabel htmlFor="institution">Institution attended</FieldLabel>
          <input
            id="institution"
            value={values.institution}
            onChange={(event) => onChange("institution", event.target.value)}
            placeholder="Enter"
            className={fieldClassName}
          />
        </div>
        <SelectField
          id="graduationYear"
          label="Graduation year"
          value={values.graduationYear}
          options={graduationYears}
          onChange={(value) => onChange("graduationYear", value)}
        />
      </div>

      <div className="relative">
        <FieldLabel htmlFor="bio">Professional bio</FieldLabel>
        <textarea
          id="bio"
          value={values.bio}
          onChange={(event) => onChange("bio", event.target.value)}
          placeholder="Enter"
          className="min-h-32 w-full rounded-xl border border-[#E6E8EC] bg-white px-4 py-3 text-sm text-healiu-dark-dark outline-none transition-colors placeholder:text-healiu-dark-lighter focus:border-healiu-blue"
        />
      </div>
    </>
  );
}

"use client";

import {
  FieldLabel,
  ProfileSelect,
  fieldClassName,
} from "@/components/_core/profile/personal-info";

const servicesOffered = [
  "Telemedicine consultation",
  "Home nursing",
  "Home physiotherapy",
  "Pharmacy consultation",
  "Maternal and child care",
  "Elderly care",
  "Laboratory sample collection",
  "Mental health support",
] as const;

const patientCategories = [
  "Adults",
  "Children",
  "Elderly",
  "Pregnant women",
  "All ages",
] as const;

const consultationTypes = [
  "In-person",
  "Home visit",
  "Video consultation",
  "Phone consultation",
  "Chat consultation",
] as const;

const countriesOfPractice = ["Nigeria", "Ghana", "Kenya", "South Africa"] as const;

const citiesByCountry: Record<(typeof countriesOfPractice)[number], string[]> = {
  Nigeria: [
    "Lagos",
    "Abuja",
    "Port Harcourt",
    "Ibadan",
    "Kano",
    "Enugu",
    "Benin City",
    "Abeokuta",
    "Ilorin",
    "Kaduna",
  ],
  Ghana: ["Accra", "Kumasi", "Tamale", "Takoradi"],
  Kenya: ["Nairobi", "Mombasa", "Kisumu", "Nakuru"],
  "South Africa": ["Johannesburg", "Cape Town", "Durban", "Pretoria"],
};

const employmentStatuses = [
  "Full-time",
  "Part-time",
  "Self-employed",
  "Contract",
  "Locum",
] as const;

export type ServicesExpertiseValues = {
  services: string;
  patientCategory: string;
  consultationType: string;
  countryOfPractice: string;
  cityOrRegion: string;
  employmentStatus: string;
  currentEmployment: string;
};

export function ServicesExpertise({
  values,
  onChange,
}: {
  values: ServicesExpertiseValues;
  onChange: <K extends keyof ServicesExpertiseValues>(
    key: K,
    value: ServicesExpertiseValues[K],
  ) => void;
}) {
  const cities =
    values.countryOfPractice in citiesByCountry
      ? citiesByCountry[
          values.countryOfPractice as keyof typeof citiesByCountry
        ]
      : [];

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <FieldLabel htmlFor="services">Services offered</FieldLabel>
          <ProfileSelect
            id="services"
            value={values.services}
            options={servicesOffered}
            onChange={(value) => onChange("services", value)}
          />
        </div>
        <div className="relative">
          <FieldLabel htmlFor="patientCategory">Patient categories</FieldLabel>
          <ProfileSelect
            id="patientCategory"
            value={values.patientCategory}
            options={patientCategories}
            onChange={(value) => onChange("patientCategory", value)}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <FieldLabel htmlFor="consultationType">Consultation types</FieldLabel>
          <ProfileSelect
            id="consultationType"
            value={values.consultationType}
            options={consultationTypes}
            onChange={(value) => onChange("consultationType", value)}
          />
        </div>
        <div className="relative">
          <FieldLabel htmlFor="countryOfPractice">Country of practice</FieldLabel>
          <ProfileSelect
            id="countryOfPractice"
            value={values.countryOfPractice}
            options={countriesOfPractice}
            onChange={(value) => {
              onChange("countryOfPractice", value);
              if (value !== values.countryOfPractice) onChange("cityOrRegion", "");
            }}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <FieldLabel htmlFor="cityOrRegion">City or region</FieldLabel>
          <ProfileSelect
            id="cityOrRegion"
            value={values.cityOrRegion}
            options={cities}
            onChange={(value) => onChange("cityOrRegion", value)}
          />
        </div>
        <div className="relative">
          <FieldLabel htmlFor="employmentStatus">Employment status</FieldLabel>
          <ProfileSelect
            id="employmentStatus"
            value={values.employmentStatus}
            options={employmentStatuses}
            onChange={(value) => onChange("employmentStatus", value)}
          />
        </div>
      </div>

      <div className="relative">
        <FieldLabel htmlFor="currentEmployment">
          Current Place Of Employment
        </FieldLabel>
        <input
          id="currentEmployment"
          value={values.currentEmployment}
          onChange={(event) => onChange("currentEmployment", event.target.value)}
          placeholder="Enter"
          className={fieldClassName}
        />
      </div>
    </>
  );
}

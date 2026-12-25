"use client";

import {
  FieldLabel,
  ProfileSelect,
} from "@/components/_core/profile/personal-info";

const workingDays = [
  "Monday to Friday",
  "Monday to Saturday",
  "Monday to Sunday",
  "Weekends only",
  "Flexible",
] as const;

const availableHours = [
  "8:00 AM - 4:00 PM",
  "9:00 AM - 5:00 PM",
  "10:00 AM - 6:00 PM",
  "8:00 AM - 8:00 PM",
  "24 hours",
  "By appointment",
] as const;

const emergencyAvailability = [
  "Available 24/7",
  "Available during working hours",
  "On-call",
  "Not available",
] as const;

export type AvailabilitySchedulingValues = {
  workingDays: string;
  availableHours: string;
  emergencyAvailability: string;
};

export function AvailabilityScheduling({
  values,
  onChange,
}: {
  values: AvailabilitySchedulingValues;
  onChange: <K extends keyof AvailabilitySchedulingValues>(
    key: K,
    value: AvailabilitySchedulingValues[K],
  ) => void;
}) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <FieldLabel htmlFor="workingDays">Working days</FieldLabel>
          <ProfileSelect
            id="workingDays"
            value={values.workingDays}
            options={workingDays}
            onChange={(value) => onChange("workingDays", value)}
          />
        </div>
        <div className="relative">
          <FieldLabel htmlFor="availableHours">Available hours</FieldLabel>
          <ProfileSelect
            id="availableHours"
            value={values.availableHours}
            options={availableHours}
            onChange={(value) => onChange("availableHours", value)}
          />
        </div>
      </div>

      <div className="relative">
        <FieldLabel htmlFor="emergencyAvailability">
          Emergency availability
        </FieldLabel>
        <ProfileSelect
          id="emergencyAvailability"
          value={values.emergencyAvailability}
          options={emergencyAvailability}
          onChange={(value) => onChange("emergencyAvailability", value)}
        />
      </div>
    </>
  );
}

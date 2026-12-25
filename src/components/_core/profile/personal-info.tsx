"use client";

import { useMemo, useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, ChevronDown, CloudUpload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const genders = ["Female", "Male", "Prefer not to say"] as const;
const photoMaxBytes = 2 * 1024 * 1024;
const documentMaxBytes = 5 * 1024 * 1024;
const dobStartMonth = new Date(1920, 0);

export const fieldClassName =
  "h-12 w-full rounded-xl border border-[#E6E8EC] bg-white px-4 text-sm text-healiu-dark-dark outline-none transition-colors placeholder:text-healiu-dark-lighter focus:border-healiu-blue";

const profileControlClassName =
  "h-12 w-full rounded-xl border-[#E6E8EC] bg-white px-4 text-sm font-normal text-healiu-dark-dark data-[size=default]:h-12 data-placeholder:text-healiu-dark-lighter focus-visible:border-healiu-blue focus-visible:ring-0";

export type PersonalInfoValues = {
  name: string;
  gender: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  photoName: string;
  ninName: string;
};

export function FieldLabel({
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

export function UploadTile({
  id,
  title,
  hint,
  fileName,
  error,
  compact = false,
  accept = "image/png,image/jpeg",
  onFile,
}: {
  id: string;
  title: string;
  hint: string;
  fileName: string;
  error?: string;
  compact?: boolean;
  accept?: string;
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
        accept={accept}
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

export function ProfileSelect({
  id,
  value,
  placeholder = "Select",
  options,
  onChange,
}: {
  id: string;
  value: string;
  placeholder?: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  const items = useMemo(
    () => options.map((option) => ({ label: option, value: option })),
    [options],
  );

  return (
    <Select
      items={items}
      value={value || null}
      onValueChange={(next) => onChange(typeof next === "string" ? next : "")}
    >
      <SelectTrigger id={id} className={profileControlClassName}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent align="start" alignItemWithTrigger={false}>
        <SelectGroup>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function parseIsoDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;

  const date = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  );
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function ProfileDatePicker({
  id,
  value,
  placeholder = "Select date",
  icon = "chevron",
  disableFuture = false,
  disablePast = false,
  startMonth,
  endMonth,
  onChange,
}: {
  id: string;
  value: string;
  placeholder?: string;
  icon?: "chevron" | "calendar";
  disableFuture?: boolean;
  disablePast?: boolean;
  startMonth?: Date;
  endMonth?: Date;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = parseIsoDate(value);
  const today = new Date();
  const disabled = [
    disableFuture ? { after: today } : undefined,
    disablePast ? { before: today } : undefined,
  ].filter((item) => item !== undefined);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            id={id}
            data-empty={!selected}
            className={cn(
              profileControlClassName,
              "justify-between hover:bg-white data-[empty=true]:text-healiu-dark-lighter",
            )}
          />
        }
      >
        {selected ? format(selected, "dd/MM/yyyy") : placeholder}
        {icon === "calendar" ? (
          <CalendarIcon className="size-4 text-healiu-dark-lighter" />
        ) : (
          <ChevronDown className="size-4 text-healiu-dark-lighter" />
        )}
      </PopoverTrigger>
      <PopoverContent className="w-auto overflow-hidden p-0" align="start">
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected}
          captionLayout="dropdown"
          startMonth={startMonth}
          endMonth={endMonth}
          disabled={disabled.length > 0 ? disabled : undefined}
          onSelect={(date) => {
            if (!date) return;
            onChange(format(date, "yyyy-MM-dd"));
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

function DateOfBirthPicker({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const today = new Date();

  return (
    <ProfileDatePicker
      id={id}
      value={value}
      disableFuture
      startMonth={dobStartMonth}
      endMonth={today}
      onChange={onChange}
    />
  );
}

export function readProfileImage(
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

export function readProfileDocument(
  file: File | undefined,
  maxBytes: number,
  setError: (message: string | null) => void,
) {
  if (!file) return null;

  const name = file.name.toLowerCase();
  const allowedType =
    file.type === "image/png" ||
    file.type === "image/jpeg" ||
    file.type === "application/pdf";
  const allowedExtension =
    name.endsWith(".png") ||
    name.endsWith(".jpg") ||
    name.endsWith(".jpeg") ||
    name.endsWith(".pdf");

  if (!allowedType && !allowedExtension) {
    setError("Use a PNG, JPEG, or PDF file.");
    return null;
  }
  if (file.size > maxBytes) {
    setError(`File must be ${Math.round(maxBytes / (1024 * 1024))} MB or smaller.`);
    return null;
  }
  setError(null);
  return file.name;
}

export function PersonalInfo({
  values,
  onChange,
}: {
  values: PersonalInfoValues;
  onChange: <K extends keyof PersonalInfoValues>(
    key: K,
    value: PersonalInfoValues[K],
  ) => void;
}) {
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [ninError, setNinError] = useState<string | null>(null);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-[132px_minmax(0,1fr)]">
        <UploadTile
          id="photo"
          title="Upload photo"
          hint="PNG, jpeg (max 2mb)"
          fileName={values.photoName}
          error={photoError ?? undefined}
          compact
          onFile={(file) => {
            const name = readProfileImage(file, photoMaxBytes, setPhotoError);
            if (name) onChange("photoName", name);
          }}
        />
        <div className="space-y-5">
          <div className="relative">
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <input
              id="name"
              value={values.name}
              onChange={(event) => onChange("name", event.target.value)}
              placeholder="Full Name"
              className={fieldClassName}
            />
          </div>
          <div className="relative">
            <FieldLabel htmlFor="gender">Gender</FieldLabel>
            <ProfileSelect
              id="gender"
              value={values.gender}
              options={genders}
              onChange={(value) => onChange("gender", value)}
            />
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
              value={values.phone}
              onChange={(event) => onChange("phone", event.target.value)}
              placeholder=""
              inputMode="tel"
              className="min-w-0 flex-1 px-3 text-sm outline-none"
            />
          </div>
        </div>
        <div className="relative">
          <FieldLabel htmlFor="dob">D.O.B</FieldLabel>
          <DateOfBirthPicker
            id="dob"
            value={values.dateOfBirth}
            onChange={(value) => onChange("dateOfBirth", value)}
          />
        </div>
      </div>

      <div className="relative">
        <FieldLabel htmlFor="address">Residential address</FieldLabel>
        <input
          id="address"
          value={values.address}
          onChange={(event) => onChange("address", event.target.value)}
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
          fileName={values.ninName}
          error={ninError ?? undefined}
          onFile={(file) => {
            const name = readProfileImage(file, documentMaxBytes, setNinError);
            if (name) onChange("ninName", name);
          }}
        />
      </div>
    </>
  );
}

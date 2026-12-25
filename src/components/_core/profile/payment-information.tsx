"use client";

import {
  FieldLabel,
  fieldClassName,
} from "@/components/_core/profile/personal-info";

export type PaymentInformationValues = {
  bankName: string;
  accountName: string;
  accountNumber: string;
};

export function PaymentInformation({
  values,
  onChange,
}: {
  values: PaymentInformationValues;
  onChange: <K extends keyof PaymentInformationValues>(
    key: K,
    value: PaymentInformationValues[K],
  ) => void;
}) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <FieldLabel htmlFor="bankName">Bank name</FieldLabel>
          <input
            id="bankName"
            value={values.bankName}
            onChange={(event) => onChange("bankName", event.target.value)}
            placeholder="Enter"
            className={fieldClassName}
          />
        </div>
        <div className="relative">
          <FieldLabel htmlFor="accountName">Account name</FieldLabel>
          <input
            id="accountName"
            value={values.accountName}
            onChange={(event) => onChange("accountName", event.target.value)}
            placeholder="Enter"
            className={fieldClassName}
          />
        </div>
      </div>

      <div className="relative">
        <FieldLabel htmlFor="accountNumber">Account number</FieldLabel>
        <input
          id="accountNumber"
          value={values.accountNumber}
          onChange={(event) => onChange("accountNumber", event.target.value)}
          placeholder="Enter"
          inputMode="numeric"
          autoComplete="off"
          className={fieldClassName}
        />
      </div>
    </>
  );
}

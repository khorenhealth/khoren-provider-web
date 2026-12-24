import { isApiError, type FieldErrors } from "@/lib/api/client";

export function splitApiErrors(
  error: unknown,
  knownFields: readonly string[],
  fallback: string,
) {
  if (!isApiError(error)) {
    return { fieldErrors: {} as FieldErrors, formError: fallback };
  }

  const fieldErrors: FieldErrors = {};
  const otherMessages: string[] = [];

  for (const [field, messages] of Object.entries(error.errors)) {
    if (knownFields.includes(field)) {
      fieldErrors[field] = messages;
    } else {
      otherMessages.push(...messages);
    }
  }

  return {
    fieldErrors,
    formError:
      Object.keys(fieldErrors).length === 0
        ? (otherMessages[0] ?? error.message)
        : (otherMessages[0] ?? null),
  };
}

export function clearFieldError(errors: FieldErrors, field: string) {
  if (!errors[field]) return errors;
  const next = { ...errors };
  delete next[field];
  return next;
}

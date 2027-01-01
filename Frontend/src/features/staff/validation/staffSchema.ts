import { z } from "zod";

export const DEFAULT_COUNTRY_CODE = "+91";

const countryCodePattern = /^\+[1-9]\d{0,3}$/;
const phoneNumberPattern = /^\d{6,14}$/;

export const staffFormSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(120),
    email: z.string().trim().min(1, "Email is required").email("Please enter a valid email address"),
    password: z
      .string()
      .trim()
      .optional()
      .refine((value) => !value || value.length >= 8, {
        message: "Password must be at least 8 characters",
      }),
    roleId: z.string().trim().min(1, "Role is required"),
    countryCode: z.string().trim(),
    phone: z.string().trim(),
  })
  .superRefine((values, ctx) => {
    const hasPhone = Boolean(values.phone);

    if (!hasPhone) {
      return;
    }

    if (!countryCodePattern.test(values.countryCode)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a valid country code (e.g. +91)",
        path: ["countryCode"],
      });
    }

    if (!phoneNumberPattern.test(values.phone)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a valid phone number (6-14 digits)",
        path: ["phone"],
      });
    }
  });

export type StaffFormValues = z.infer<typeof staffFormSchema>;

export const splitPhoneValue = (raw: string | null | undefined): { countryCode: string; phone: string } => {
  const value = (raw ?? "").trim();

  if (!value) {
    return { countryCode: DEFAULT_COUNTRY_CODE, phone: "" };
  }

  if (value.startsWith("+")) {
    const digits = value.slice(1).replace(/\D/g, "");

    // Legacy numbers have no stored split point; assume a 10-digit national number.
    if (digits.length > 10) {
      return { countryCode: `+${digits.slice(0, digits.length - 10)}`, phone: digits.slice(-10) };
    }

    return { countryCode: DEFAULT_COUNTRY_CODE, phone: digits };
  }

  return { countryCode: DEFAULT_COUNTRY_CODE, phone: value.replace(/\D/g, "") };
};

export const combinePhoneValue = (countryCode: string, phone: string): string | undefined => {
  if (!phone.trim()) {
    return undefined;
  }

  return `${countryCode.trim()}${phone.trim()}`;
};

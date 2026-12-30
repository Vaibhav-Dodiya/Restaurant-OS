import { z } from "zod";

export const staffFormSchema = z.object({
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
  phone: z.string().trim().max(20).optional().or(z.literal("")),
});

export type StaffFormValues = z.infer<typeof staffFormSchema>;

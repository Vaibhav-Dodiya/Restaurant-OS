import { z } from "zod";

export const tableFormSchema = z.object({
  tableNumber: z.string().trim().min(1, "Table number is required").max(50),
  floor: z.string().trim().max(50).optional().or(z.literal("")),
  capacity: z
    .number({ message: "Capacity is required" })
    .int("Capacity must be a whole number")
    .min(1, "Capacity must be at least 1")
    .max(50, "Capacity is too large"),
});

export type TableFormValues = z.infer<typeof tableFormSchema>;

import { z } from "zod";

export const categoryFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  description: z.string().trim().max(255).optional().or(z.literal("")),
  displayOrder: z.number().int("Must be a whole number").min(0, "Must be 0 or more"),
  isActive: z.boolean(),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;

export const itemFormSchema = z.object({
  categoryId: z.string().trim().min(1, "Category is required"),
  name: z.string().trim().min(1, "Name is required").max(120),
  description: z.string().trim().max(255).optional().or(z.literal("")),
});

export type ItemFormValues = z.infer<typeof itemFormSchema>;

export const variantFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  price: z.number({ message: "Price is required" }).min(0, "Price cannot be negative"),
  isDefault: z.boolean(),
});

export type VariantFormValues = z.infer<typeof variantFormSchema>;

export const modifierGroupFormSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(120),
    isRequired: z.boolean(),
    minSelect: z.number().int("Must be a whole number").min(0, "Must be 0 or more"),
    maxSelect: z.number().int("Must be a whole number").min(0, "Must be 0 or more"),
  })
  .refine((data) => data.maxSelect >= data.minSelect, {
    message: "Max select must be greater than or equal to min select",
    path: ["maxSelect"],
  });

export type ModifierGroupFormValues = z.infer<typeof modifierGroupFormSchema>;

export const modifierFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  priceAdjustment: z.number({ message: "Price adjustment is required" }),
  isAvailable: z.boolean(),
});

export type ModifierFormValues = z.infer<typeof modifierFormSchema>;

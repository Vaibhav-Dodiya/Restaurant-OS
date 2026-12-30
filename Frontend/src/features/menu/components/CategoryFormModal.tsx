import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextField } from "@/components/ui/TextField";
import { Textarea } from "@/components/ui/Textarea";

import { useCreateCategory, useUpdateCategory } from "../hooks/useMenuCategories";
import type { MenuCategory } from "../types/menu.types";
import { categoryFormSchema, type CategoryFormValues } from "../validation/menuSchemas";

type CategoryFormModalProps = {
  open: boolean;
  onClose: () => void;
  category?: MenuCategory | null;
};

export const CategoryFormModal = ({ open, onClose, category }: CategoryFormModalProps) => {
  const isEditing = Boolean(category);
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: { name: "", description: "", displayOrder: 0, isActive: true },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: category?.name ?? "",
        description: category?.description ?? "",
        displayOrder: category?.displayOrder ?? 0,
        isActive: category?.isActive ?? true,
      });
    }
  }, [open, category, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const payload = {
      name: values.name,
      description: values.description || undefined,
      displayOrder: values.displayOrder,
      isActive: values.isActive,
    };

    if (isEditing && category) {
      await updateCategory.mutateAsync({ id: category.id, input: payload });
    } else {
      await createCategory.mutateAsync(payload);
    }

    onClose();
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit category" : "Add category"}
      description={isEditing ? "Update this menu category." : "Create a new menu category."}
      size="sm"
    >
      <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-4">
        <TextField label="Name" placeholder="Appetizers" error={errors.name?.message} {...register("name")} />
        <Textarea
          label="Description (optional)"
          placeholder="Short description shown to staff"
          error={errors.description?.message}
          {...register("description")}
        />
        <TextField
          label="Display order"
          type="number"
          min={0}
          error={errors.displayOrder?.message}
          {...register("displayOrder", { valueAsNumber: true })}
        />
        <label className="flex items-center gap-2 text-sm text-text">
          <input type="checkbox" className="h-4 w-4 rounded border-border accent-[#527a59]" {...register("isActive")} />
          Active
        </label>

        <div className="mt-2 flex justify-end gap-3">
          <Button
            type="button"
            onClick={onClose}
            className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} className="w-auto px-4">
            {isEditing ? "Save changes" : "Add category"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

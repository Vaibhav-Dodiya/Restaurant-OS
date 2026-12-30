import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextField } from "@/components/ui/TextField";

import { useCreateVariant, useUpdateVariant } from "../hooks/useMenuVariants";
import type { MenuVariant } from "../types/menu.types";
import { variantFormSchema, type VariantFormValues } from "../validation/menuSchemas";

type VariantFormModalProps = {
  open: boolean;
  onClose: () => void;
  menuItemId: string;
  variant?: MenuVariant | null;
};

export const VariantFormModal = ({ open, onClose, menuItemId, variant }: VariantFormModalProps) => {
  const isEditing = Boolean(variant);
  const createVariant = useCreateVariant(menuItemId);
  const updateVariant = useUpdateVariant(menuItemId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VariantFormValues>({
    resolver: zodResolver(variantFormSchema),
    defaultValues: { name: "", price: 0, isDefault: false },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: variant?.name ?? "",
        price: variant ? Number(variant.price) : 0,
        isDefault: variant?.isDefault ?? false,
      });
    }
  }, [open, variant, reset]);

  const onSubmit = handleSubmit(async (values) => {
    if (isEditing && variant) {
      await updateVariant.mutateAsync({ id: variant.id, input: values });
    } else {
      await createVariant.mutateAsync(values);
    }

    onClose();
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit variant" : "Add variant"}
      description="Variants let guests choose a size or option with its own price."
      size="sm"
    >
      <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-4">
        <TextField label="Name" placeholder="Regular" error={errors.name?.message} {...register("name")} />
        <TextField
          label="Price"
          type="number"
          min={0}
          step="0.01"
          error={errors.price?.message}
          {...register("price", { valueAsNumber: true })}
        />
        <label className="flex items-center gap-2 text-sm text-text">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border accent-[#527a59]"
            {...register("isDefault")}
          />
          Default variant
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
            {isEditing ? "Save changes" : "Add variant"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

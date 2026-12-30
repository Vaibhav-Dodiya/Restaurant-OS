import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextField } from "@/components/ui/TextField";

import { useCreateModifier, useUpdateModifier } from "../hooks/useMenuModifiers";
import type { Modifier } from "../types/menu.types";
import { modifierFormSchema, type ModifierFormValues } from "../validation/menuSchemas";

type ModifierFormModalProps = {
  open: boolean;
  onClose: () => void;
  modifierGroupId: string;
  modifier?: Modifier | null;
};

export const ModifierFormModal = ({
  open,
  onClose,
  modifierGroupId,
  modifier,
}: ModifierFormModalProps) => {
  const isEditing = Boolean(modifier);
  const createModifier = useCreateModifier(modifierGroupId);
  const updateModifier = useUpdateModifier(modifierGroupId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ModifierFormValues>({
    resolver: zodResolver(modifierFormSchema),
    defaultValues: { name: "", priceAdjustment: 0, isAvailable: true },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: modifier?.name ?? "",
        priceAdjustment: modifier ? Number(modifier.priceAdjustment) : 0,
        isAvailable: modifier?.isAvailable ?? true,
      });
    }
  }, [open, modifier, reset]);

  const onSubmit = handleSubmit(async (values) => {
    if (isEditing && modifier) {
      await updateModifier.mutateAsync({ id: modifier.id, input: values });
    } else {
      await createModifier.mutateAsync(values);
    }

    onClose();
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit modifier" : "Add modifier"}
      description="A single add-on choice within this group."
      size="sm"
    >
      <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-4">
        <TextField label="Name" placeholder="Extra cheese" error={errors.name?.message} {...register("name")} />
        <TextField
          label="Price adjustment"
          type="number"
          step="0.01"
          error={errors.priceAdjustment?.message}
          {...register("priceAdjustment", { valueAsNumber: true })}
        />
        <label className="flex items-center gap-2 text-sm text-text">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border accent-[#527a59]"
            {...register("isAvailable")}
          />
          Available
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
            {isEditing ? "Save changes" : "Add modifier"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextField } from "@/components/ui/TextField";

import { useCreateModifierGroup, useUpdateModifierGroup } from "../hooks/useMenuModifierGroups";
import type { ModifierGroup } from "../types/menu.types";
import { modifierGroupFormSchema, type ModifierGroupFormValues } from "../validation/menuSchemas";

type ModifierGroupFormModalProps = {
  open: boolean;
  onClose: () => void;
  menuItemId: string;
  modifierGroup?: ModifierGroup | null;
};

export const ModifierGroupFormModal = ({
  open,
  onClose,
  menuItemId,
  modifierGroup,
}: ModifierGroupFormModalProps) => {
  const isEditing = Boolean(modifierGroup);
  const createModifierGroup = useCreateModifierGroup(menuItemId);
  const updateModifierGroup = useUpdateModifierGroup(menuItemId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ModifierGroupFormValues>({
    resolver: zodResolver(modifierGroupFormSchema),
    defaultValues: { name: "", isRequired: false, minSelect: 0, maxSelect: 1 },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: modifierGroup?.name ?? "",
        isRequired: modifierGroup?.isRequired ?? false,
        minSelect: modifierGroup?.minSelect ?? 0,
        maxSelect: modifierGroup?.maxSelect ?? 1,
      });
    }
  }, [open, modifierGroup, reset]);

  const onSubmit = handleSubmit(async (values) => {
    if (isEditing && modifierGroup) {
      await updateModifierGroup.mutateAsync({ id: modifierGroup.id, input: values });
    } else {
      await createModifierGroup.mutateAsync(values);
    }

    onClose();
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit modifier group" : "Add modifier group"}
      description="Group related add-ons, like toppings or spice level."
      size="sm"
    >
      <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-4">
        <TextField label="Name" placeholder="Toppings" error={errors.name?.message} {...register("name")} />

        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Min select"
            type="number"
            min={0}
            error={errors.minSelect?.message}
            {...register("minSelect", { valueAsNumber: true })}
          />
          <TextField
            label="Max select"
            type="number"
            min={0}
            error={errors.maxSelect?.message}
            {...register("maxSelect", { valueAsNumber: true })}
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-text">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border accent-[#527a59]"
            {...register("isRequired")}
          />
          Required selection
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
            {isEditing ? "Save changes" : "Add group"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

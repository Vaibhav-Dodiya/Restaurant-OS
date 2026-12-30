import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { TextField } from "@/components/ui/TextField";
import { Textarea } from "@/components/ui/Textarea";

import { useCreateMenuItem, useUpdateMenuItem } from "../hooks/useMenuItems";
import type { MenuCategory, MenuItem } from "../types/menu.types";
import { itemFormSchema, type ItemFormValues } from "../validation/menuSchemas";

type ItemFormModalProps = {
  open: boolean;
  onClose: () => void;
  item?: MenuItem | null;
  categories: MenuCategory[];
};

export const ItemFormModal = ({ open, onClose, item, categories }: ItemFormModalProps) => {
  const isEditing = Boolean(item);
  const createItem = useCreateMenuItem();
  const updateItem = useUpdateMenuItem();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ItemFormValues>({
    resolver: zodResolver(itemFormSchema),
    defaultValues: { categoryId: "", name: "", description: "" },
  });

  useEffect(() => {
    if (open) {
      reset({
        categoryId: item?.categoryId ?? categories[0]?.id ?? "",
        name: item?.name ?? "",
        description: item?.description ?? "",
      });
    }
  }, [open, item, categories, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const payload = {
      categoryId: values.categoryId,
      name: values.name,
      description: values.description || undefined,
    };

    if (isEditing && item) {
      await updateItem.mutateAsync({ id: item.id, input: payload });
    } else {
      await createItem.mutateAsync(payload);
    }

    onClose();
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit menu item" : "Add menu item"}
      description={isEditing ? "Update this menu item." : "Create a new menu item."}
      size="sm"
    >
      <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-4">
        <Select label="Category" error={errors.categoryId?.message} {...register("categoryId")}>
          <option value="" disabled>
            Select a category
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </Select>

        <TextField label="Name" placeholder="Burger" error={errors.name?.message} {...register("name")} />
        <Textarea
          label="Description (optional)"
          placeholder="Short description shown to staff"
          error={errors.description?.message}
          {...register("description")}
        />

        <div className="mt-2 flex justify-end gap-3">
          <Button
            type="button"
            onClick={onClose}
            className="w-auto border border-border bg-surface px-4 text-text hover:bg-soft-green"
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} className="w-auto px-4">
            {isEditing ? "Save changes" : "Add item"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextField } from "@/components/ui/TextField";

import { useCreateTable, useUpdateTable } from "../hooks/useTables";
import type { DiningTable } from "../types/table.types";
import { tableFormSchema, type TableFormValues } from "../validation/tableSchema";

type TableFormModalProps = {
  open: boolean;
  onClose: () => void;
  table?: DiningTable | null;
};

export const TableFormModal = ({ open, onClose, table }: TableFormModalProps) => {
  const isEditing = Boolean(table);
  const createTable = useCreateTable();
  const updateTable = useUpdateTable();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TableFormValues>({
    resolver: zodResolver(tableFormSchema),
    defaultValues: { tableNumber: "", floor: "", capacity: 2 },
  });

  useEffect(() => {
    if (open) {
      reset({
        tableNumber: table?.tableNumber ?? "",
        floor: table?.floor ?? "",
        capacity: table?.capacity ?? 2,
      });
    }
  }, [open, table, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const payload = {
      tableNumber: values.tableNumber,
      floor: values.floor || undefined,
      capacity: values.capacity,
    };

    if (isEditing && table) {
      await updateTable.mutateAsync({ id: table.id, input: payload });
    } else {
      await createTable.mutateAsync(payload);
    }

    onClose();
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit table" : "Add table"}
      description={isEditing ? "Update this table's details." : "Add a new table to the floor plan."}
      size="sm"
    >
      <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-4">
        <TextField
          label="Table number"
          placeholder="T-12"
          error={errors.tableNumber?.message}
          {...register("tableNumber")}
        />
        <TextField
          label="Floor (optional)"
          placeholder="Floor 1"
          error={errors.floor?.message}
          {...register("floor")}
        />
        <TextField
          label="Capacity"
          type="number"
          min={1}
          max={50}
          error={errors.capacity?.message}
          {...register("capacity", { valueAsNumber: true })}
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
            {isEditing ? "Save changes" : "Add table"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

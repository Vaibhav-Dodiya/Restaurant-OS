import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { IconButton } from "@/components/ui/IconButton";
import { Modal } from "@/components/ui/Modal";
import { formatCurrency } from "@/lib/currency";

import {
  useDeleteModifier,
  useModifiersQuery,
  useUpdateModifierAvailability,
} from "../hooks/useMenuModifiers";
import { ModifierFormModal } from "./ModifierFormModal";
import type { Modifier, ModifierGroup } from "../types/menu.types";

type ModifierGroupDetailModalProps = {
  open: boolean;
  onClose: () => void;
  modifierGroup: ModifierGroup | null;
  canManage: boolean;
};

export const ModifierGroupDetailModal = ({
  open,
  onClose,
  modifierGroup,
  canManage,
}: ModifierGroupDetailModalProps) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editingModifier, setEditingModifier] = useState<Modifier | null>(null);
  const [deletingModifier, setDeletingModifier] = useState<Modifier | null>(null);

  const modifierGroupId = modifierGroup?.id ?? "";
  const query = useModifiersQuery(modifierGroupId, { page: 1, limit: 50 });
  const updateAvailability = useUpdateModifierAvailability(modifierGroupId);
  const deleteModifier = useDeleteModifier(modifierGroupId);

  const columns: DataTableColumn<Modifier>[] = [
    { key: "name", header: "Name", render: (row) => row.name },
    {
      key: "priceAdjustment",
      header: "Price adjustment",
      render: (row) => {
        const amount = Number(row.priceAdjustment);
        return amount >= 0 ? `+${formatCurrency(amount)}` : `-${formatCurrency(Math.abs(amount))}`;
      },
    },
    {
      key: "isAvailable",
      header: "Availability",
      render: (row) =>
        canManage ? (
          <button
            type="button"
            onClick={() => updateAvailability.mutate({ id: row.id, isAvailable: !row.isAvailable })}
          >
            <Badge tone={row.isAvailable ? "success" : "danger"}>
              {row.isAvailable ? "Available" : "Unavailable"}
            </Badge>
          </button>
        ) : (
          <Badge tone={row.isAvailable ? "success" : "danger"}>
            {row.isAvailable ? "Available" : "Unavailable"}
          </Badge>
        ),
    },
    ...(canManage
      ? [
          {
            key: "actions",
            header: "",
            className: "w-20",
            render: (row: Modifier) => (
              <div className="flex items-center gap-2">
                <IconButton
                  aria-label="Edit modifier"
                  onClick={() => {
                    setEditingModifier(row);
                    setFormOpen(true);
                  }}
                >
                  <Pencil size={14} />
                </IconButton>
                <IconButton
                  tone="danger"
                  aria-label="Delete modifier"
                  onClick={() => setDeletingModifier(row)}
                >
                  <Trash2 size={14} />
                </IconButton>
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={modifierGroup ? `Modifiers · ${modifierGroup.name}` : "Modifiers"}
      description="Individual choices guests can add within this group."
      size="lg"
    >
      <div className="flex flex-col gap-4">
        {canManage && (
          <div className="flex justify-end">
            <Button
              className="w-auto px-4"
              onClick={() => {
                setEditingModifier(null);
                setFormOpen(true);
              }}
            >
              <Plus size={16} />
              Add modifier
            </Button>
          </div>
        )}

        <DataTable
          columns={columns}
          rows={query.data?.data ?? []}
          rowKey={(row) => row.id}
          isLoading={query.isLoading}
          isError={query.isError}
          onRetry={() => void query.refetch()}
          emptyTitle="No modifiers yet"
          emptyDescription="Add the first modifier for this group."
        />
      </div>

      <ModifierFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        modifierGroupId={modifierGroupId}
        modifier={editingModifier}
      />

      <ConfirmDialog
        open={Boolean(deletingModifier)}
        title="Remove this modifier?"
        description={`"${deletingModifier?.name}" will no longer be offered to guests.`}
        confirmLabel="Remove"
        isLoading={deleteModifier.isPending}
        onCancel={() => setDeletingModifier(null)}
        onConfirm={() => {
          if (!deletingModifier) return;
          deleteModifier.mutate(deletingModifier.id, {
            onSuccess: () => setDeletingModifier(null),
          });
        }}
      />
    </Modal>
  );
};

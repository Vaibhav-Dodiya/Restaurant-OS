import { Pencil, Plus, Settings2, Trash2 } from "lucide-react";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { IconButton } from "@/components/ui/IconButton";
import { Modal } from "@/components/ui/Modal";
import { formatCurrency } from "@/lib/currency";

import { useDeleteModifierGroup, useModifierGroupsQuery } from "../hooks/useMenuModifierGroups";
import { useDeleteVariant, useVariantsQuery } from "../hooks/useMenuVariants";
import { ModifierGroupDetailModal } from "./ModifierGroupDetailModal";
import { ModifierGroupFormModal } from "./ModifierGroupFormModal";
import { VariantFormModal } from "./VariantFormModal";
import type { MenuItem, MenuVariant, ModifierGroup } from "../types/menu.types";

type ItemDetailModalProps = {
  open: boolean;
  onClose: () => void;
  item: MenuItem | null;
  canManage: boolean;
};

export const ItemDetailModal = ({ open, onClose, item, canManage }: ItemDetailModalProps) => {
  const menuItemId = item?.id ?? "";

  const [variantFormOpen, setVariantFormOpen] = useState(false);
  const [editingVariant, setEditingVariant] = useState<MenuVariant | null>(null);
  const [deletingVariant, setDeletingVariant] = useState<MenuVariant | null>(null);

  const [groupFormOpen, setGroupFormOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<ModifierGroup | null>(null);
  const [deletingGroup, setDeletingGroup] = useState<ModifierGroup | null>(null);
  const [viewingGroup, setViewingGroup] = useState<ModifierGroup | null>(null);

  const variantsQuery = useVariantsQuery(menuItemId, { page: 1, limit: 50 });
  const groupsQuery = useModifierGroupsQuery(menuItemId, { page: 1, limit: 50 });
  const deleteVariant = useDeleteVariant(menuItemId);
  const deleteGroup = useDeleteModifierGroup(menuItemId);

  const variantColumns: DataTableColumn<MenuVariant>[] = [
    { key: "name", header: "Name", render: (row) => row.name },
    { key: "price", header: "Price", render: (row) => formatCurrency(Number(row.price)) },
    {
      key: "isDefault",
      header: "Default",
      render: (row) => (row.isDefault ? <Badge tone="success">Default</Badge> : "—"),
    },
    ...(canManage
      ? [
          {
            key: "actions",
            header: "",
            className: "w-20",
            render: (row: MenuVariant) => (
              <div className="flex items-center gap-2">
                <IconButton
                  aria-label="Edit variant"
                  onClick={() => {
                    setEditingVariant(row);
                    setVariantFormOpen(true);
                  }}
                >
                  <Pencil size={14} />
                </IconButton>
                <IconButton tone="danger" aria-label="Delete variant" onClick={() => setDeletingVariant(row)}>
                  <Trash2 size={14} />
                </IconButton>
              </div>
            ),
          },
        ]
      : []),
  ];

  const groupColumns: DataTableColumn<ModifierGroup>[] = [
    { key: "name", header: "Name", render: (row) => row.name },
    {
      key: "select",
      header: "Select range",
      render: (row) => `${row.minSelect}–${row.maxSelect}`,
    },
    {
      key: "isRequired",
      header: "Required",
      render: (row) => (row.isRequired ? <Badge tone="warning">Required</Badge> : "Optional"),
    },
    {
      key: "actions",
      header: "",
      className: "w-32",
      render: (row: ModifierGroup) => (
        <div className="flex items-center gap-2">
          <IconButton aria-label="Manage modifiers" onClick={() => setViewingGroup(row)}>
            <Settings2 size={14} />
          </IconButton>
          {canManage && (
            <>
              <IconButton
                aria-label="Edit modifier group"
                onClick={() => {
                  setEditingGroup(row);
                  setGroupFormOpen(true);
                }}
              >
                <Pencil size={14} />
              </IconButton>
              <IconButton tone="danger" aria-label="Delete modifier group" onClick={() => setDeletingGroup(row)}>
                <Trash2 size={14} />
              </IconButton>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={item ? item.name : "Menu item"}
      description="Manage variants and modifier groups for this item."
      size="lg"
    >
      <div className="flex flex-col gap-6">
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-text">Variants</h3>
            {canManage && (
              <Button
                className="w-auto px-3 py-1.5 text-xs"
                onClick={() => {
                  setEditingVariant(null);
                  setVariantFormOpen(true);
                }}
              >
                <Plus size={14} />
                Add variant
              </Button>
            )}
          </div>
          <DataTable
            columns={variantColumns}
            rows={variantsQuery.data?.data ?? []}
            rowKey={(row) => row.id}
            isLoading={variantsQuery.isLoading}
            isError={variantsQuery.isError}
            onRetry={() => void variantsQuery.refetch()}
            emptyTitle="No variants yet"
            emptyDescription="Add at least one variant so this item can be ordered."
          />
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-text">Modifier groups</h3>
            {canManage && (
              <Button
                className="w-auto px-3 py-1.5 text-xs"
                onClick={() => {
                  setEditingGroup(null);
                  setGroupFormOpen(true);
                }}
              >
                <Plus size={14} />
                Add group
              </Button>
            )}
          </div>
          <DataTable
            columns={groupColumns}
            rows={groupsQuery.data?.data ?? []}
            rowKey={(row) => row.id}
            isLoading={groupsQuery.isLoading}
            isError={groupsQuery.isError}
            onRetry={() => void groupsQuery.refetch()}
            emptyTitle="No modifier groups yet"
            emptyDescription="Add a group like Toppings or Spice level."
          />
        </section>
      </div>

      <VariantFormModal
        open={variantFormOpen}
        onClose={() => setVariantFormOpen(false)}
        menuItemId={menuItemId}
        variant={editingVariant}
      />
      <ModifierGroupFormModal
        open={groupFormOpen}
        onClose={() => setGroupFormOpen(false)}
        menuItemId={menuItemId}
        modifierGroup={editingGroup}
      />
      <ModifierGroupDetailModal
        open={Boolean(viewingGroup)}
        onClose={() => setViewingGroup(null)}
        modifierGroup={viewingGroup}
        canManage={canManage}
      />

      <ConfirmDialog
        open={Boolean(deletingVariant)}
        title="Remove this variant?"
        description={`"${deletingVariant?.name}" will no longer be orderable.`}
        confirmLabel="Remove"
        isLoading={deleteVariant.isPending}
        onCancel={() => setDeletingVariant(null)}
        onConfirm={() => {
          if (!deletingVariant) return;
          deleteVariant.mutate(deletingVariant.id, { onSuccess: () => setDeletingVariant(null) });
        }}
      />

      <ConfirmDialog
        open={Boolean(deletingGroup)}
        title="Remove this modifier group?"
        description={`"${deletingGroup?.name}" and its modifiers will be removed.`}
        confirmLabel="Remove"
        isLoading={deleteGroup.isPending}
        onCancel={() => setDeletingGroup(null)}
        onConfirm={() => {
          if (!deletingGroup) return;
          deleteGroup.mutate(deletingGroup.id, { onSuccess: () => setDeletingGroup(null) });
        }}
      />
    </Modal>
  );
};

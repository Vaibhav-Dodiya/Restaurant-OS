import { Pencil, Plus, Settings2, Trash2 } from "lucide-react";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { ListPageHeader } from "@/components/common/ListPageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { IconButton } from "@/components/ui/IconButton";
import { Pagination } from "@/components/ui/Pagination";
import { useAuth } from "@/context/AuthContext";
import { hasPermission } from "@/features/auth/permissions/permissions";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

import { CategoryFormModal } from "../components/CategoryFormModal";
import { ItemDetailModal } from "../components/ItemDetailModal";
import { ItemFormModal } from "../components/ItemFormModal";
import { useCategoriesQuery, useDeleteCategory, useUpdateCategory } from "../hooks/useMenuCategories";
import {
  useDeleteMenuItem,
  useMenuItemsQuery,
  useUpdateMenuItemAvailability,
} from "../hooks/useMenuItems";
import type { MenuCategory, MenuItem } from "../types/menu.types";

export const MenuPage = () => {
  const { employee } = useAuth();
  const canManage = hasPermission(employee?.role.name, "menu.edit");

  const [categoryFormOpen, setCategoryFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<MenuCategory | null>(null);

  const [itemPage, setItemPage] = useState(1);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [itemFormOpen, setItemFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<MenuItem | null>(null);
  const [viewingItem, setViewingItem] = useState<MenuItem | null>(null);

  const debouncedSearch = useDebouncedValue(search);

  const categoriesQuery = useCategoriesQuery({ page: 1, limit: 100 });
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const itemsQuery = useMenuItemsQuery({
    page: itemPage,
    limit: 10,
    search: debouncedSearch || undefined,
    categoryId: categoryFilter || undefined,
  });
  const updateAvailability = useUpdateMenuItemAvailability();
  const deleteItem = useDeleteMenuItem();

  const categories = categoriesQuery.data?.data ?? [];

  const categoryColumns: DataTableColumn<MenuCategory>[] = [
    { key: "name", header: "Name", render: (row) => row.name },
    { key: "displayOrder", header: "Order", render: (row) => row.displayOrder },
    {
      key: "isActive",
      header: "Status",
      render: (row) =>
        canManage ? (
          <button
            type="button"
            onClick={() =>
              updateCategory.mutate({ id: row.id, input: { isActive: !row.isActive } })
            }
          >
            <Badge tone={row.isActive ? "success" : "danger"}>
              {row.isActive ? "Active" : "Inactive"}
            </Badge>
          </button>
        ) : (
          <Badge tone={row.isActive ? "success" : "danger"}>
            {row.isActive ? "Active" : "Inactive"}
          </Badge>
        ),
    },
    ...(canManage
      ? [
          {
            key: "actions",
            header: "",
            className: "w-20",
            render: (row: MenuCategory) => (
              <div className="flex items-center gap-2">
                <IconButton
                  aria-label="Edit category"
                  onClick={() => {
                    setEditingCategory(row);
                    setCategoryFormOpen(true);
                  }}
                >
                  <Pencil size={14} />
                </IconButton>
                <IconButton
                  tone="danger"
                  aria-label="Delete category"
                  onClick={() => setDeletingCategory(row)}
                >
                  <Trash2 size={14} />
                </IconButton>
              </div>
            ),
          },
        ]
      : []),
  ];

  const itemColumns: DataTableColumn<MenuItem>[] = [
    { key: "name", header: "Name", render: (row) => row.name },
    { key: "category", header: "Category", render: (row) => row.category.name },
    {
      key: "isAvailable",
      header: "Availability",
      render: (row) => (
        <button
          type="button"
          onClick={() =>
            updateAvailability.mutate({ id: row.id, isAvailable: !row.isAvailable })
          }
        >
          <Badge tone={row.isAvailable ? "success" : "danger"}>
            {row.isAvailable ? "Available" : "Unavailable"}
          </Badge>
        </button>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-32",
      render: (row: MenuItem) => (
        <div className="flex items-center gap-2">
          <IconButton aria-label="Manage variants and modifiers" onClick={() => setViewingItem(row)}>
            <Settings2 size={14} />
          </IconButton>
          {canManage && (
            <>
              <IconButton
                aria-label="Edit item"
                onClick={() => {
                  setEditingItem(row);
                  setItemFormOpen(true);
                }}
              >
                <Pencil size={14} />
              </IconButton>
              <IconButton tone="danger" aria-label="Delete item" onClick={() => setDeletingItem(row)}>
                <Trash2 size={14} />
              </IconButton>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <ListPageHeader title="Menu Management" description="Manage categories, items, variants and modifiers." />

      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-text">Categories</h3>
          {canManage && (
            <Button
              className="w-auto px-3 py-1.5 text-xs"
              onClick={() => {
                setEditingCategory(null);
                setCategoryFormOpen(true);
              }}
            >
              <Plus size={14} />
              Add category
            </Button>
          )}
        </div>
        <DataTable
          columns={categoryColumns}
          rows={categories}
          rowKey={(row) => row.id}
          isLoading={categoriesQuery.isLoading}
          isError={categoriesQuery.isError}
          onRetry={() => void categoriesQuery.refetch()}
          emptyTitle="No categories yet"
          emptyDescription="Add your first menu category to get started."
        />
      </Card>

      <ListPageHeader
        title="Items"
        searchValue={search}
        onSearchChange={(value) => {
          setSearch(value);
          setItemPage(1);
        }}
        searchPlaceholder="Search items..."
        filters={
          <select
            value={categoryFilter}
            onChange={(event) => {
              setCategoryFilter(event.target.value);
              setItemPage(1);
            }}
            className="rounded-control border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        }
        actions={
          canManage && (
            <Button
              className="w-auto px-4"
              onClick={() => {
                setEditingItem(null);
                setItemFormOpen(true);
              }}
            >
              <Plus size={16} />
              Add item
            </Button>
          )
        }
      />

      <Card className="p-5">
        <DataTable
          columns={itemColumns}
          rows={itemsQuery.data?.data ?? []}
          rowKey={(row) => row.id}
          isLoading={itemsQuery.isLoading}
          isError={itemsQuery.isError}
          onRetry={() => void itemsQuery.refetch()}
          emptyTitle="No items found"
          emptyDescription="Try adjusting your search or filters."
        />

        {itemsQuery.data && (
          <div className="mt-2">
            <Pagination meta={itemsQuery.data.pagination} onPageChange={setItemPage} />
          </div>
        )}
      </Card>

      <CategoryFormModal
        open={categoryFormOpen}
        onClose={() => setCategoryFormOpen(false)}
        category={editingCategory}
      />
      <ItemFormModal
        open={itemFormOpen}
        onClose={() => setItemFormOpen(false)}
        item={editingItem}
        categories={categories}
      />
      <ItemDetailModal
        open={Boolean(viewingItem)}
        onClose={() => setViewingItem(null)}
        item={viewingItem}
        canManage={canManage}
      />

      <ConfirmDialog
        open={Boolean(deletingCategory)}
        title="Remove this category?"
        description={`"${deletingCategory?.name}" will be removed. Items in this category are not deleted.`}
        confirmLabel="Remove"
        isLoading={deleteCategory.isPending}
        onCancel={() => setDeletingCategory(null)}
        onConfirm={() => {
          if (!deletingCategory) return;
          deleteCategory.mutate(deletingCategory.id, { onSuccess: () => setDeletingCategory(null) });
        }}
      />

      <ConfirmDialog
        open={Boolean(deletingItem)}
        title="Remove this item?"
        description={`"${deletingItem?.name}" will be removed from the menu.`}
        confirmLabel="Remove"
        isLoading={deleteItem.isPending}
        onCancel={() => setDeletingItem(null)}
        onConfirm={() => {
          if (!deletingItem) return;
          deleteItem.mutate(deletingItem.id, { onSuccess: () => setDeletingItem(null) });
        }}
      />
    </div>
  );
};

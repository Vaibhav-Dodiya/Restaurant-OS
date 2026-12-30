import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { ListPageHeader } from "@/components/common/ListPageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { IconButton } from "@/components/ui/IconButton";
import { Pagination } from "@/components/ui/Pagination";
import { hasPermission } from "@/features/auth/permissions/permissions";
import { useAuth } from "@/context/AuthContext";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

import { TableFormModal } from "../components/TableFormModal";
import { useDeleteTable, useTablesQuery, useUpdateTableStatus } from "../hooks/useTables";
import type { DiningTable, TableStatus } from "../types/table.types";

const STATUS_OPTIONS: TableStatus[] = ["AVAILABLE", "OCCUPIED", "RESERVED", "CLEANING"];

const STATUS_TONE: Record<TableStatus, "success" | "warning" | "info" | "neutral"> = {
  AVAILABLE: "success",
  OCCUPIED: "warning",
  RESERVED: "info",
  CLEANING: "neutral",
};

export const TablesPage = () => {
  const { employee } = useAuth();
  const canManage = hasPermission(employee?.role.name, "tables.manage");
  const canUpdateStatus = canManage || hasPermission(employee?.role.name, "tables.updateStatus");

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TableStatus | "">("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<DiningTable | null>(null);
  const [deletingTable, setDeletingTable] = useState<DiningTable | null>(null);

  const debouncedSearch = useDebouncedValue(search);

  const query = useTablesQuery({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: statusFilter || undefined,
  });

  const updateStatus = useUpdateTableStatus();
  const deleteTable = useDeleteTable();

  const columns: DataTableColumn<DiningTable>[] = [
    { key: "tableNumber", header: "Table", render: (row) => row.tableNumber },
    { key: "floor", header: "Floor", render: (row) => row.floor ?? "—" },
    { key: "capacity", header: "Capacity", render: (row) => row.capacity },
    {
      key: "status",
      header: "Status",
      render: (row) =>
        canUpdateStatus ? (
          <select
            value={row.status}
            onChange={(event) =>
              updateStatus.mutate({ id: row.id, status: event.target.value as TableStatus })
            }
            className="rounded-control border border-border bg-surface px-2 py-1 text-xs font-medium text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        ) : (
          <Badge tone={STATUS_TONE[row.status]}>{row.status}</Badge>
        ),
    },
    ...(canManage
      ? [
          {
            key: "actions",
            header: "",
            className: "w-24",
            render: (row: DiningTable) => (
              <div className="flex items-center gap-2">
                <IconButton
                  aria-label="Edit table"
                  onClick={() => {
                    setEditingTable(row);
                    setFormOpen(true);
                  }}
                >
                  <Pencil size={14} />
                </IconButton>
                <IconButton
                  tone="danger"
                  aria-label="Delete table"
                  onClick={() => setDeletingTable(row)}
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
    <div className="flex flex-col gap-6">
      <ListPageHeader
        title="Tables"
        description="Manage your floor plan, capacity and live table status."
        searchValue={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        searchPlaceholder="Search by table number or floor..."
        filters={
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value as TableStatus | "");
              setPage(1);
            }}
            className="rounded-control border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        }
        actions={
          canManage && (
            <Button
              className="w-auto px-4"
              onClick={() => {
                setEditingTable(null);
                setFormOpen(true);
              }}
            >
              <Plus size={16} />
              Add table
            </Button>
          )
        }
      />

      <Card className="p-5">
        <DataTable
          columns={columns}
          rows={query.data?.data ?? []}
          rowKey={(row) => row.id}
          isLoading={query.isLoading}
          isError={query.isError}
          onRetry={() => void query.refetch()}
          emptyTitle="No tables found"
          emptyDescription="Try adjusting your search or filters."
        />

        {query.data && (
          <div className="mt-2">
            <Pagination meta={query.data.pagination} onPageChange={setPage} />
          </div>
        )}
      </Card>

      <TableFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        table={editingTable}
      />

      <ConfirmDialog
        open={Boolean(deletingTable)}
        title="Remove this table?"
        description={`"${deletingTable?.tableNumber}" will be removed from your active floor plan.`}
        confirmLabel="Remove"
        isLoading={deleteTable.isPending}
        onCancel={() => setDeletingTable(null)}
        onConfirm={() => {
          if (!deletingTable) return;
          deleteTable.mutate(deletingTable.id, {
            onSuccess: () => setDeletingTable(null),
          });
        }}
      />
    </div>
  );
};

import { Pencil, Plus } from "lucide-react";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { ListPageHeader } from "@/components/common/ListPageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconButton } from "@/components/ui/IconButton";
import { Pagination } from "@/components/ui/Pagination";
import { useAuth } from "@/context/AuthContext";
import { hasPermission } from "@/features/auth/permissions/permissions";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

import { StaffFormModal } from "../components/StaffFormModal";
import { useAvailableRoles, useStaffQuery, useUpdateStaffStatus } from "../hooks/useStaff";
import type { StaffMember } from "../types/staff.types";

type StatusFilter = "" | "true" | "false";

export const StaffPage = () => {
  const { employee: currentEmployee } = useAuth();
  const canManage = hasPermission(currentEmployee?.role.name, "staff.manage");

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);

  const debouncedSearch = useDebouncedValue(search);
  const rolesQuery = useAvailableRoles();

  const query = useStaffQuery({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
    roleId: roleFilter || undefined,
    isActive: statusFilter === "" ? undefined : statusFilter === "true",
  });

  const updateStatus = useUpdateStaffStatus();

  const columns: DataTableColumn<StaffMember>[] = [
    { key: "name", header: "Name", render: (row) => row.name },
    { key: "email", header: "Email", render: (row) => row.email },
    { key: "role", header: "Role", render: (row) => row.role.name },
    { key: "phone", header: "Phone", render: (row) => row.phone ?? "—" },
    {
      key: "status",
      header: "Status",
      render: (row) =>
        canManage ? (
          <button
            type="button"
            onClick={() => updateStatus.mutate({ id: row.id, isActive: !row.isActive })}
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
            className: "w-16",
            render: (row: StaffMember) => (
              <IconButton
                aria-label="Edit staff member"
                onClick={() => {
                  setEditingStaff(row);
                  setFormOpen(true);
                }}
              >
                <Pencil size={14} />
              </IconButton>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className="flex flex-col gap-6">
      <ListPageHeader
        title="Users & Staff"
        description="Manage employee accounts, roles and access."
        searchValue={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        searchPlaceholder="Search by name or email..."
        filters={
          <>
            <select
              value={roleFilter}
              onChange={(event) => {
                setRoleFilter(event.target.value);
                setPage(1);
              }}
              className="rounded-control border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="">All roles</option>
              {(rolesQuery.data ?? []).map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value as StatusFilter);
                setPage(1);
              }}
              className="rounded-control border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="">All statuses</option>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </>
        }
        actions={
          canManage && (
            <Button
              className="w-auto px-4"
              onClick={() => {
                setEditingStaff(null);
                setFormOpen(true);
              }}
            >
              <Plus size={16} />
              Add staff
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
          emptyTitle="No staff found"
          emptyDescription="Try adjusting your search or filters."
        />

        {query.data && (
          <div className="mt-2">
            <Pagination meta={query.data.meta} onPageChange={setPage} />
          </div>
        )}
      </Card>

      <StaffFormModal open={formOpen} onClose={() => setFormOpen(false)} staff={editingStaff} />
    </div>
  );
};

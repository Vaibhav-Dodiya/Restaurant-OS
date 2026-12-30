import { Eye, Plus } from "lucide-react";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { ListPageHeader } from "@/components/common/ListPageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconButton } from "@/components/ui/IconButton";
import { Pagination } from "@/components/ui/Pagination";
import { useAuth } from "@/context/AuthContext";
import { hasPermission } from "@/features/auth/permissions/permissions";
import { formatCurrency, formatDateTime } from "@/lib/currency";

import { CreateInvoiceModal } from "../components/CreateInvoiceModal";
import { InvoiceDetailModal } from "../components/InvoiceDetailModal";
import { InvoiceStatusBadge } from "../components/InvoiceStatusBadge";
import { useInvoicesQuery } from "../hooks/useBilling";
import type { Invoice, InvoiceStatus } from "../types/billing.types";

const STATUS_OPTIONS: InvoiceStatus[] = ["OPEN", "PARTIALLY_PAID", "PAID", "VOID"];

export const BillingPage = () => {
  const { employee } = useAuth();
  const canCreate = hasPermission(employee?.role.name, "billing.generate");

  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "">("");
  const [createOpen, setCreateOpen] = useState(false);
  const [viewingInvoiceId, setViewingInvoiceId] = useState<string | null>(null);

  const query = useInvoicesQuery({
    page,
    limit: 10,
    status: statusFilter || undefined,
  });

  const columns: DataTableColumn<Invoice>[] = [
    { key: "number", header: "Invoice #", render: (row) => row.invoiceNumber },
    { key: "order", header: "Order", render: (row) => `#${row.orderId.slice(-8).toUpperCase()}` },
    { key: "status", header: "Status", render: (row) => <InvoiceStatusBadge status={row.status} /> },
    { key: "total", header: "Total", render: (row) => formatCurrency(Number(row.totalAmount)) },
    { key: "paid", header: "Paid", render: (row) => formatCurrency(Number(row.amountPaid)) },
    { key: "due", header: "Due", render: (row) => formatCurrency(Number(row.amountDue)) },
    { key: "created", header: "Created", render: (row) => formatDateTime(row.createdAt) },
    {
      key: "actions",
      header: "",
      className: "w-16",
      render: (row) => (
        <IconButton aria-label="View invoice" onClick={() => setViewingInvoiceId(row.id)}>
          <Eye size={14} />
        </IconButton>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <ListPageHeader
        title="Billing & POS"
        description="Generate invoices from completed orders, record payments and manage bills."
        filters={
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value as InvoiceStatus | "");
              setPage(1);
            }}
            className="rounded-control border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status.replace("_", " ")}
              </option>
            ))}
          </select>
        }
        actions={
          canCreate && (
            <Button className="w-auto px-4" onClick={() => setCreateOpen(true)}>
              <Plus size={16} />
              Create invoice
            </Button>
          )
        }
      />

      <Card className="p-5">
        <DataTable
          columns={columns}
          rows={query.data?.invoices ?? []}
          rowKey={(row) => row.id}
          isLoading={query.isLoading}
          isError={query.isError}
          onRetry={() => void query.refetch()}
          emptyTitle="No invoices found"
          emptyDescription="Try adjusting your filters, or create a new invoice from a completed order."
        />

        {query.data && (
          <div className="mt-2">
            <Pagination meta={query.data.pagination} onPageChange={setPage} />
          </div>
        )}
      </Card>

      <CreateInvoiceModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <InvoiceDetailModal invoiceId={viewingInvoiceId} onClose={() => setViewingInvoiceId(null)} />
    </div>
  );
};

import { Eye, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { ListPageHeader } from "@/components/common/ListPageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { IconButton } from "@/components/ui/IconButton";
import { Pagination } from "@/components/ui/Pagination";
import { useAuth } from "@/context/AuthContext";
import { hasPermission } from "@/features/auth/permissions/permissions";
import { formatCurrency, formatDateTime } from "@/lib/currency";

import { CreateOrderModal } from "../components/CreateOrderModal";
import { OrderDetailModal } from "../components/OrderDetailModal";
import { OrderStatusBadge } from "../components/OrderStatusBadge";
import { useDeleteOrder, useOrdersQuery } from "../hooks/useOrders";
import type { Order, OrderStatus, OrderType } from "../types/order.types";

const STATUS_OPTIONS: OrderStatus[] = [
  "PENDING",
  "ACCEPTED",
  "PREPARING",
  "READY",
  "SERVED",
  "COMPLETED",
  "PAID",
  "CANCELLED",
];

const TYPE_OPTIONS: OrderType[] = ["DINE_IN", "TAKEAWAY", "DELIVERY"];

const isDeletable = (order: Order) => order.status === "PENDING" || order.status === "CANCELLED";

export const OrdersPage = () => {
  const { employee } = useAuth();
  const canCreate = hasPermission(employee?.role.name, "orders.create");
  const canDelete = hasPermission(employee?.role.name, "orders.delete");

  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "">("");
  const [typeFilter, setTypeFilter] = useState<OrderType | "">("");
  const [createOpen, setCreateOpen] = useState(false);
  const [viewingOrderId, setViewingOrderId] = useState<string | null>(null);
  const [deletingOrder, setDeletingOrder] = useState<Order | null>(null);

  const query = useOrdersQuery({
    page,
    limit: 10,
    status: statusFilter || undefined,
    orderType: typeFilter || undefined,
  });

  const deleteOrder = useDeleteOrder();

  const columns: DataTableColumn<Order>[] = [
    { key: "id", header: "Order ID", render: (row) => `#${row.id.slice(-8).toUpperCase()}` },
    { key: "table", header: "Table", render: (row) => row.table?.tableNumber ?? "—" },
    { key: "type", header: "Type", render: (row) => row.orderType.replace("_", " ") },
    { key: "items", header: "Items", render: (row) => row.items.length },
    { key: "amount", header: "Amount", render: (row) => formatCurrency(Number(row.totalAmount)) },
    { key: "status", header: "Status", render: (row) => <OrderStatusBadge status={row.status} /> },
    { key: "time", header: "Placed", render: (row) => formatDateTime(row.createdAt) },
    {
      key: "actions",
      header: "",
      className: "w-20",
      render: (row) => (
        <div className="flex items-center gap-2">
          <IconButton aria-label="View order" onClick={() => setViewingOrderId(row.id)}>
            <Eye size={14} />
          </IconButton>
          {canDelete && isDeletable(row) && (
            <IconButton tone="danger" aria-label="Delete order" onClick={() => setDeletingOrder(row)}>
              <Trash2 size={14} />
            </IconButton>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <ListPageHeader
        title="Orders"
        description="Create and track orders across dine-in, takeaway and delivery."
        filters={
          <>
            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value as OrderStatus | "");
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

            <select
              value={typeFilter}
              onChange={(event) => {
                setTypeFilter(event.target.value as OrderType | "");
                setPage(1);
              }}
              className="rounded-control border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="">All types</option>
              {TYPE_OPTIONS.map((type) => (
                <option key={type} value={type}>
                  {type.replace("_", " ")}
                </option>
              ))}
            </select>
          </>
        }
        actions={
          canCreate && (
            <Button className="w-auto px-4" onClick={() => setCreateOpen(true)}>
              <Plus size={16} />
              New order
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
          emptyTitle="No orders found"
          emptyDescription="Try adjusting your filters, or create a new order."
        />

        {query.data && (
          <div className="mt-2">
            <Pagination meta={query.data.pagination} onPageChange={setPage} />
          </div>
        )}
      </Card>

      <CreateOrderModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <OrderDetailModal orderId={viewingOrderId} onClose={() => setViewingOrderId(null)} />

      <ConfirmDialog
        open={Boolean(deletingOrder)}
        title="Remove this order?"
        description={`Order #${deletingOrder?.id.slice(-8).toUpperCase()} will be removed.`}
        confirmLabel="Remove"
        isLoading={deleteOrder.isPending}
        onCancel={() => setDeletingOrder(null)}
        onConfirm={() => {
          if (!deletingOrder) return;
          deleteOrder.mutate(deletingOrder.id, { onSuccess: () => setDeletingOrder(null) });
        }}
      />
    </div>
  );
};

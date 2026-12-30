import { Eye } from "lucide-react";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { ListPageHeader } from "@/components/common/ListPageHeader";
import { Card } from "@/components/ui/Card";
import { IconButton } from "@/components/ui/IconButton";
import { useAuth } from "@/context/AuthContext";
import { formatCurrency, formatDateTime } from "@/lib/currency";

import { OrderDetailModal } from "../components/OrderDetailModal";
import { OrderStatusBadge } from "../components/OrderStatusBadge";
import { useOrdersQuery } from "../hooks/useOrders";
import type { Order, OrderStatus } from "../types/order.types";

const ACTIVE_STATUSES = new Set<OrderStatus>(["PENDING", "ACCEPTED", "PREPARING", "READY", "SERVED"]);

const STATUS_FILTERS: (OrderStatus | "ALL")[] = [
  "ALL",
  "PENDING",
  "ACCEPTED",
  "PREPARING",
  "READY",
  "SERVED",
  "COMPLETED",
  "CANCELLED",
];

type WaiterOrdersPageProps = {
  mode: "active" | "history";
};

export const WaiterOrdersPage = ({ mode }: WaiterOrdersPageProps) => {
  const { employee } = useAuth();
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "ALL">("ALL");
  const [viewingOrderId, setViewingOrderId] = useState<string | null>(null);

  // A single waiter's own order volume is small, so this is fetched in one
  // page (capped at the API's max) and filtered/sorted client-side, same
  // approach as the dashboard aggregates.
  const query = useOrdersQuery({ page: 1, limit: 100, employeeId: employee?.id });

  const rows = (query.data?.data ?? [])
    .filter((order) => (mode === "active" ? ACTIVE_STATUSES.has(order.status) : true))
    .filter((order) => (statusFilter === "ALL" ? true : order.status === statusFilter))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const columns: DataTableColumn<Order>[] = [
    { key: "id", header: "Order ID", render: (row) => `#${row.id.slice(-8).toUpperCase()}` },
    { key: "table", header: "Table", render: (row) => row.table?.tableNumber ?? "—" },
    { key: "type", header: "Type", render: (row) => row.orderType.replace("_", " ") },
    { key: "items", header: "Items", render: (row) => row.items.length },
    { key: "amount", header: "Amount", render: (row) => formatCurrency(row.totalAmount) },
    { key: "status", header: "Status", render: (row) => <OrderStatusBadge status={row.status} /> },
    { key: "time", header: "Placed", render: (row) => formatDateTime(row.createdAt) },
    {
      key: "actions",
      header: "",
      className: "w-16",
      render: (row) => (
        <IconButton aria-label="View order" onClick={() => setViewingOrderId(row.id)}>
          <Eye size={14} />
        </IconButton>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <ListPageHeader
        title={mode === "active" ? "Active Orders" : "Order History"}
        description={
          mode === "active"
            ? "Orders you're currently serving, from placed to served."
            : "Every order you've created, including completed and cancelled ones."
        }
        filters={
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as OrderStatus | "ALL")}
            className="rounded-control border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {STATUS_FILTERS.map((status) => (
              <option key={status} value={status}>
                {status === "ALL" ? "All statuses" : status}
              </option>
            ))}
          </select>
        }
      />

      <Card className="p-5">
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(row) => row.id}
          isLoading={query.isLoading}
          isError={query.isError}
          onRetry={() => void query.refetch()}
          emptyTitle={mode === "active" ? "No active orders" : "No orders yet"}
          emptyDescription="Orders you create from the Create Order page will show up here."
        />
      </Card>

      <OrderDetailModal orderId={viewingOrderId} onClose={() => setViewingOrderId(null)} />
    </div>
  );
};

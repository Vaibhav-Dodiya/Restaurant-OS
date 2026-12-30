import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

import { MOCK_RECENT_ORDERS } from "../data/mockDashboardData";
import type { OrderStatus } from "../types/dashboard.types";

const STATUS_TONE: Record<OrderStatus, "neutral" | "success" | "warning" | "danger" | "info"> = {
  NEW: "info",
  PREPARING: "warning",
  READY: "neutral",
  SERVED: "info",
  COMPLETED: "success",
  CANCELLED: "danger",
};

const STATUS_LABEL: Record<OrderStatus, string> = {
  NEW: "New",
  PREPARING: "Preparing",
  READY: "Ready",
  SERVED: "Served",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

const formatAmount = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const RecentOrders = () => {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-text">Recent Orders</h3>
          <p className="text-sm text-text-secondary">Latest activity across all channels.</p>
        </div>
        <Link
          to="/dashboard/orders"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover"
        >
          View All
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-text-secondary">
              <th className="py-2 pr-4 font-medium">Order ID</th>
              <th className="py-2 pr-4 font-medium">Table</th>
              <th className="py-2 pr-4 font-medium">Type</th>
              <th className="py-2 pr-4 font-medium">Items</th>
              <th className="py-2 pr-4 font-medium">Amount</th>
              <th className="py-2 pr-4 font-medium">Status</th>
              <th className="py-2 pr-0 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_RECENT_ORDERS.map((order) => (
              <tr key={order.id} className="border-b border-border/70 last:border-0">
                <td className="py-3 pr-4 font-medium text-text">{order.id}</td>
                <td className="py-3 pr-4 text-text-secondary">{order.tableNumber ?? "—"}</td>
                <td className="py-3 pr-4 text-text-secondary">{order.orderType}</td>
                <td className="py-3 pr-4 text-text-secondary">{order.itemsCount}</td>
                <td className="py-3 pr-4 text-text">{formatAmount(order.amount)}</td>
                <td className="py-3 pr-4">
                  <Badge tone={STATUS_TONE[order.status]}>{STATUS_LABEL[order.status]}</Badge>
                </td>
                <td className="py-3 pr-0 text-text-secondary">{formatTime(order.placedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

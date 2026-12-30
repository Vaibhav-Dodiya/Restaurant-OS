import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/feedback/EmptyState";
import { OrderStatusBadge } from "@/features/orders/components/OrderStatusBadge";
import type { Order } from "@/features/orders/types/order.types";
import { formatCurrency, formatDateTime } from "@/lib/currency";

type LiveRecentOrdersProps = {
  orders: Order[];
  viewAllHref: string;
  title?: string;
  description?: string;
  emptyTitle?: string;
  emptyDescription?: string;
};

export const LiveRecentOrders = ({
  orders,
  viewAllHref,
  title = "Recent Orders",
  description = "Latest activity across all channels.",
  emptyTitle = "No orders yet",
  emptyDescription = "New orders will show up here.",
}: LiveRecentOrdersProps) => (
  <Card className="p-5">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="text-base font-semibold text-text">{title}</h3>
        <p className="text-sm text-text-secondary">{description}</p>
      </div>
      <Link
        to={viewAllHref}
        className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover"
      >
        View All
        <ArrowRight size={14} />
      </Link>
    </div>

    {orders.length === 0 ? (
      <EmptyState title={emptyTitle} description={emptyDescription} />
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-text-secondary">
              <th className="py-2 pr-4 font-medium">Order ID</th>
              <th className="py-2 pr-4 font-medium">Table</th>
              <th className="py-2 pr-4 font-medium">Type</th>
              <th className="py-2 pr-4 font-medium">Amount</th>
              <th className="py-2 pr-4 font-medium">Status</th>
              <th className="py-2 pr-0 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-border/70 last:border-0">
                <td className="py-3 pr-4 font-medium text-text">
                  #{order.id.slice(-8).toUpperCase()}
                </td>
                <td className="py-3 pr-4 text-text-secondary">{order.table?.tableNumber ?? "—"}</td>
                <td className="py-3 pr-4 text-text-secondary">{order.orderType.replace("_", " ")}</td>
                <td className="py-3 pr-4 text-text">{formatCurrency(order.totalAmount)}</td>
                <td className="py-3 pr-4">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="py-3 pr-0 text-text-secondary">{formatDateTime(order.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </Card>
);

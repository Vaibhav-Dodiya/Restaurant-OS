import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/feedback/EmptyState";
import { OrderStatusBadge } from "@/features/orders/components/OrderStatusBadge";
import type { Order } from "@/features/orders/types/order.types";
import { formatDateTime } from "@/lib/currency";

type KitchenUpdatesPanelProps = {
  orders: Order[];
};

// Reads kitchen progress off the waiter's own orders (order.status), not the
// kitchen-ticket endpoint: the backend's kitchen module only allows
// ADMIN/MANAGER/CHEF to read tickets at all (see KITCHEN_ROLES in
// kitchen.constants.ts), so a WAITER has no access to that data to show.
export const KitchenUpdatesPanel = ({ orders }: KitchenUpdatesPanelProps) => (
  <Card className="p-5">
    <div className="mb-4">
      <h3 className="text-base font-semibold text-text">Kitchen Updates</h3>
      <p className="text-sm text-text-secondary">Live status of your own active orders.</p>
    </div>

    {orders.length === 0 ? (
      <EmptyState
        title="No active orders"
        description="Orders you create will show their kitchen progress here."
      />
    ) : (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {orders.map((order) => (
          <div
            key={order.id}
            className={`rounded-card border border-border p-3 ${
              order.status === "READY" ? "ring-2 ring-emerald-500" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-text">
                  {order.table?.tableNumber ?? order.orderType.replace("_", " ")}
                </p>
                <p className="text-xs text-text-secondary">{formatDateTime(order.createdAt)}</p>
              </div>
              <OrderStatusBadge status={order.status} />
            </div>

            <ul className="mt-2 flex flex-col gap-1">
              {order.items.map((item) => (
                <li key={item.id} className="truncate text-xs text-text-secondary">
                  {item.quantity}&times; {item.variant.menuItem.name} ({item.variant.name})
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )}
  </Card>
);

import { useState } from "react";

import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { hasPermission } from "@/features/auth/permissions/permissions";
import { formatCurrency, formatDateTime } from "@/lib/currency";

import { useOrderQuery, useUpdateOrderStatus } from "../hooks/useOrders";
import { ORDER_STATUS_ROLE_ACCESS, ORDER_STATUS_TRANSITIONS } from "../types/order.types";
import { EditOrderModal } from "./EditOrderModal";
import { OrderStatusBadge } from "./OrderStatusBadge";

type OrderDetailModalProps = {
  orderId: string | null;
  onClose: () => void;
};

export const OrderDetailModal = ({ orderId, onClose }: OrderDetailModalProps) => {
  const { employee } = useAuth();
  const { data: order, isLoading } = useOrderQuery(orderId);
  const updateStatus = useUpdateOrderStatus();
  const [isEditing, setIsEditing] = useState(false);

  const roleName = employee?.role.name;
  const nextStatuses = order
    ? ORDER_STATUS_TRANSITIONS[order.status].filter((status) =>
        ORDER_STATUS_ROLE_ACCESS[status].includes(roleName ?? "")
      )
    : [];
  const canEditItems =
    order?.status === "PENDING" && hasPermission(roleName, "orders.create");

  return (
    <Modal
      open={Boolean(orderId)}
      onClose={onClose}
      title={order ? `Order ${order.id.slice(-8).toUpperCase()}` : "Order details"}
      size="lg"
    >
      {isLoading && <p className="text-sm text-text-secondary">Loading order...</p>}

      {order && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div>
              <p className="text-text-secondary">Type</p>
              <p className="font-medium text-text">{order.orderType.replace("_", " ")}</p>
            </div>
            <div>
              <p className="text-text-secondary">Table</p>
              <p className="font-medium text-text">{order.table?.tableNumber ?? "—"}</p>
            </div>
            <div>
              <p className="text-text-secondary">Status</p>
              <OrderStatusBadge status={order.status} />
            </div>
            <div>
              <p className="text-text-secondary">Placed</p>
              <p className="font-medium text-text">{formatDateTime(order.createdAt)}</p>
            </div>
          </div>

          {canEditItems && (
            <div className="flex justify-end">
              <Button
                type="button"
                onClick={() => setIsEditing(true)}
                className="w-auto border border-border bg-surface px-3 py-1.5 text-xs text-text hover:bg-soft-green"
              >
                Edit items
              </Button>
            </div>
          )}

          <div className="rounded-card border border-border">
            {order.items.map((item) => (
              <div key={item.id} className="border-b border-border px-3 py-2.5 text-sm last:border-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-text">
                    {item.quantity}&times; {item.variant.menuItem.name} ({item.variant.name})
                  </p>
                  <span className="font-medium text-text">{formatCurrency(Number(item.price) * item.quantity)}</span>
                </div>
                {item.modifiers.length > 0 && (
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {item.modifiers.map((modifier) => modifier.modifier.name).join(", ")}
                  </p>
                )}
                {item.notes && <p className="mt-0.5 text-xs text-text-secondary">Note: {item.notes}</p>}
              </div>
            ))}
            <div className="flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-text">
              <span>Total</span>
              <span>{formatCurrency(Number(order.totalAmount))}</span>
            </div>
          </div>

          {nextStatuses.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-text-secondary">Update status</p>
              <div className="flex flex-wrap gap-2">
                {nextStatuses.map((status) => (
                  <Button
                    key={status}
                    type="button"
                    isLoading={updateStatus.isPending}
                    onClick={() => updateStatus.mutate({ id: order.id, status })}
                    className={`w-auto px-3 py-1.5 text-xs ${
                      status === "CANCELLED" ? "bg-red-600 hover:bg-red-700" : ""
                    }`}
                  >
                    Mark as {status.replace("_", " ")}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {isEditing && order && (
        <EditOrderModal key={order.id} order={order} onClose={() => setIsEditing(false)} />
      )}
    </Modal>
  );
};

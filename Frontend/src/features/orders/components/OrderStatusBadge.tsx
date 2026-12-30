import { Badge } from "@/components/ui/Badge";

import type { OrderStatus } from "../types/order.types";

const STATUS_TONE: Record<OrderStatus, "neutral" | "success" | "warning" | "danger" | "info"> = {
  PENDING: "neutral",
  ACCEPTED: "info",
  PREPARING: "warning",
  READY: "info",
  SERVED: "info",
  COMPLETED: "success",
  PAID: "success",
  CANCELLED: "danger",
};

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => (
  <Badge tone={STATUS_TONE[status]}>{status}</Badge>
);

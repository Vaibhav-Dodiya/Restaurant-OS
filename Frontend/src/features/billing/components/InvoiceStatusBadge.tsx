import { Badge } from "@/components/ui/Badge";

import type { InvoiceStatus } from "../types/billing.types";

const STATUS_TONE: Record<InvoiceStatus, "neutral" | "success" | "warning" | "danger" | "info"> = {
  OPEN: "info",
  PARTIALLY_PAID: "warning",
  PAID: "success",
  VOID: "danger",
};

export const InvoiceStatusBadge = ({ status }: { status: InvoiceStatus }) => (
  <Badge tone={STATUS_TONE[status]}>{status.replace("_", " ")}</Badge>
);

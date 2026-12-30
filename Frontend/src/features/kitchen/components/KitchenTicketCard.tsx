import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

import { useTableLabels, useUpdateItemStatus, useUpdateTicketStatus } from "../hooks/useKitchen";
import { KITCHEN_STATUS_TRANSITIONS, type KitchenTicket, type KitchenTicketStatus } from "../types/kitchen.types";

const STATUS_TONE: Record<KitchenTicketStatus, "neutral" | "warning" | "success"> = {
  PENDING: "neutral",
  PREPARING: "warning",
  READY: "success",
};

const elapsedLabel = (iso: string) => {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  return `${hours}h ${minutes % 60}m ago`;
};

export const KitchenTicketCard = ({
  ticket,
  canAdvance,
}: {
  ticket: KitchenTicket;
  canAdvance: boolean;
}) => {
  const { labelFor } = useTableLabels();
  const updateTicketStatus = useUpdateTicketStatus();
  const updateItemStatus = useUpdateItemStatus();

  const nextTicketStatus = KITCHEN_STATUS_TRANSITIONS[ticket.status];
  const allItemsReady = ticket.items.every((item) => item.status === "READY");
  const ticketAdvanceBlocked = ticket.status === "PREPARING" && !allItemsReady;

  const tableLabel = labelFor(ticket.order.tableId);
  const locationLabel =
    ticket.order.orderType === "DINE_IN" ? tableLabel ?? "Unassigned table" : ticket.order.orderType.replace("_", " ");

  return (
    <Card className="flex flex-col gap-3 p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-text">{locationLabel}</p>
          <p className="text-xs text-text-secondary">{elapsedLabel(ticket.createdAt)}</p>
        </div>
        <Badge tone={STATUS_TONE[ticket.status]}>{ticket.status}</Badge>
      </div>

      <ul className="flex flex-col gap-2">
        {ticket.items.map((item) => {
          const nextItemStatus = KITCHEN_STATUS_TRANSITIONS[item.status];

          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-control border border-border px-2.5 py-1.5 text-xs"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-text">
                  {item.orderItem.quantity}&times; {item.orderItem.variant.menuItem.name} (
                  {item.orderItem.variant.name})
                </p>
                {item.orderItem.notes && (
                  <p className="truncate text-text-secondary">Note: {item.orderItem.notes}</p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <Badge tone={STATUS_TONE[item.status]}>{item.status}</Badge>
                {canAdvance && nextItemStatus && (
                  <button
                    type="button"
                    title={`Mark as ${nextItemStatus}`}
                    onClick={() =>
                      updateItemStatus.mutate({ ticketId: ticket.id, itemId: item.id, status: nextItemStatus })
                    }
                    className="flex h-6 w-6 items-center justify-center rounded-control border border-border text-text-secondary transition-colors hover:border-primary hover:text-primary"
                  >
                    <ArrowRight size={12} />
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {canAdvance && nextTicketStatus && (
        <button
          type="button"
          disabled={ticketAdvanceBlocked}
          title={ticketAdvanceBlocked ? "All items must be ready first" : undefined}
          onClick={() => updateTicketStatus.mutate({ id: ticket.id, status: nextTicketStatus })}
          className="flex items-center justify-center gap-1.5 rounded-control bg-primary px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
        >
          Mark ticket {nextTicketStatus}
          <ArrowRight size={14} />
        </button>
      )}
    </Card>
  );
};

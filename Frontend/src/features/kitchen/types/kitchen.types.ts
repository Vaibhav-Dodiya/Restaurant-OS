export type KitchenTicketStatus = "PENDING" | "PREPARING" | "READY";

export const KITCHEN_STATUS_TRANSITIONS: Record<KitchenTicketStatus, KitchenTicketStatus | null> = {
  PENDING: "PREPARING",
  PREPARING: "READY",
  READY: null,
};

export type KitchenOrderType = "DINE_IN" | "TAKEAWAY" | "DELIVERY";

export type KitchenTicketItem = {
  id: string;
  orderItemId: string;
  status: KitchenTicketStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  orderItem: {
    id: string;
    quantity: number;
    notes: string | null;
    variant: {
      id: string;
      name: string;
      menuItem: { id: string; name: string };
    };
  };
};

export type KitchenTicket = {
  id: string;
  orderId: string;
  status: KitchenTicketStatus;
  createdAt: string;
  updatedAt: string;
  order: {
    id: string;
    orderType: KitchenOrderType;
    status: string;
    tableId: string | null;
    createdAt: string;
  };
  items: KitchenTicketItem[];
};

export type ListKitchenTicketsParams = {
  page?: number;
  limit?: number;
  status?: KitchenTicketStatus;
  orderType?: KitchenOrderType;
  tableId?: string;
};

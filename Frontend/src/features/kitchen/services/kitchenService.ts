import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope, PaginationMeta } from "@/lib/apiTypes";

import type {
  KitchenTicket,
  KitchenTicketStatus,
  ListKitchenTicketsParams,
} from "../types/kitchen.types";

export const kitchenService = {
  async list(params: ListKitchenTicketsParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ data: KitchenTicket[]; pagination: PaginationMeta }>
    >("/kitchen/tickets", { params });

    return response.data.data;
  },

  async updateTicketStatus(id: string, status: KitchenTicketStatus) {
    const response = await apiClient.patch<ApiEnvelope<{ ticket: KitchenTicket }>>(
      `/kitchen/tickets/${id}/status`,
      { status }
    );

    return response.data.data.ticket;
  },

  async updateItemStatus(ticketId: string, itemId: string, status: KitchenTicketStatus) {
    const response = await apiClient.patch<ApiEnvelope<{ ticket: KitchenTicket }>>(
      `/kitchen/tickets/${ticketId}/items/${itemId}/status`,
      { status }
    );

    return response.data.data.ticket;
  },
};

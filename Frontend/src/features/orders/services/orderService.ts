import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope, PaginationMeta } from "@/lib/apiTypes";

import type {
  CreateOrderInput,
  CreateOrderItemInput,
  ListOrdersParams,
  Order,
  OrderStatus,
} from "../types/order.types";

export const orderService = {
  async list(params: ListOrdersParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ data: Order[]; pagination: PaginationMeta }>
    >("/orders", { params });

    return response.data.data;
  },

  async get(id: string) {
    const response = await apiClient.get<ApiEnvelope<{ order: Order }>>(`/orders/${id}`);
    return response.data.data.order;
  },

  async create(input: CreateOrderInput) {
    const response = await apiClient.post<ApiEnvelope<{ order: Order }>>("/orders", input);
    return response.data.data.order;
  },

  async update(id: string, input: { items: CreateOrderItemInput[] }) {
    const response = await apiClient.patch<ApiEnvelope<{ order: Order }>>(
      `/orders/${id}`,
      input
    );

    return response.data.data.order;
  },

  async updateStatus(id: string, status: OrderStatus) {
    const response = await apiClient.patch<ApiEnvelope<{ order: Order }>>(
      `/orders/${id}/status`,
      { status }
    );

    return response.data.data.order;
  },

  async remove(id: string) {
    await apiClient.delete<ApiEnvelope<{ deleted: true }>>(`/orders/${id}`);
  },
};

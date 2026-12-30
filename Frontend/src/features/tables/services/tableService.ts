import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope, PaginationMeta } from "@/lib/apiTypes";

import type {
  CreateTableInput,
  DiningTable,
  ListTablesParams,
  TableStatus,
  UpdateTableInput,
} from "../types/table.types";

export const tableService = {
  async list(params: ListTablesParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ data: DiningTable[]; pagination: PaginationMeta }>
    >("/dining-tables", { params });

    return response.data.data;
  },

  async create(input: CreateTableInput) {
    const response = await apiClient.post<ApiEnvelope<{ table: DiningTable }>>(
      "/dining-tables",
      input
    );

    return response.data.data.table;
  },

  async update(id: string, input: UpdateTableInput) {
    const response = await apiClient.patch<ApiEnvelope<{ table: DiningTable }>>(
      `/dining-tables/${id}`,
      input
    );

    return response.data.data.table;
  },

  async updateStatus(id: string, status: TableStatus) {
    const response = await apiClient.patch<ApiEnvelope<{ table: DiningTable }>>(
      `/dining-tables/${id}/status`,
      { status }
    );

    return response.data.data.table;
  },

  async remove(id: string) {
    await apiClient.delete<ApiEnvelope<{ deleted: true }>>(`/dining-tables/${id}`);
  },
};

import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope, PaginationMeta } from "@/lib/apiTypes";

import type {
  CreateStaffInput,
  ListStaffParams,
  StaffMember,
  UpdateStaffInput,
} from "../types/staff.types";

export const staffService = {
  async list(params: ListStaffParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ data: StaffMember[]; meta: PaginationMeta }>
    >("/employees", { params });

    return response.data.data;
  },

  async create(input: CreateStaffInput) {
    const response = await apiClient.post<ApiEnvelope<{ employee: StaffMember }>>(
      "/employees",
      input
    );

    return response.data.data.employee;
  },

  async update(id: string, input: UpdateStaffInput) {
    const response = await apiClient.patch<ApiEnvelope<{ employee: StaffMember }>>(
      `/employees/${id}`,
      input
    );

    return response.data.data.employee;
  },

  async updateStatus(id: string, isActive: boolean) {
    const response = await apiClient.patch<ApiEnvelope<{ employee: StaffMember }>>(
      `/employees/${id}/status`,
      { isActive }
    );

    return response.data.data.employee;
  },
};

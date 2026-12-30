import { apiClient } from "@/lib/apiClient";

import type { Employee, LoginCredentials, LoginResult } from "../types/auth.types";

type ApiEnvelope<T> = {
  success: true;
  message: string;
  data: T;
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResult> {
    const response = await apiClient.post<ApiEnvelope<LoginResult>>(
      "/auth/login",
      credentials
    );

    return response.data.data;
  },

  async refresh(): Promise<{ accessToken: string }> {
    const response = await apiClient.post<ApiEnvelope<{ accessToken: string }>>(
      "/auth/refresh"
    );

    return response.data.data;
  },

  async logout(): Promise<void> {
    await apiClient.post("/auth/logout");
  },

  async me(): Promise<Employee> {
    const response = await apiClient.get<ApiEnvelope<{ employee: Employee }>>(
      "/auth/me"
    );

    return response.data.data.employee;
  },
};

import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope, PaginationMeta } from "@/lib/apiTypes";

import type {
  CreateInvoiceInput,
  Invoice,
  InvoiceSummary,
  ListInvoicesParams,
  PaymentRecord,
  RecordPaymentInput,
  VoidInvoiceInput,
} from "../types/billing.types";

export const billingService = {
  async list(params: ListInvoicesParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ invoices: Invoice[]; pagination: PaginationMeta }>
    >("/billing", { params });

    return response.data.data;
  },

  async get(id: string) {
    const response = await apiClient.get<ApiEnvelope<{ invoice: Invoice }>>(`/billing/${id}`);
    return response.data.data.invoice;
  },

  async getByOrderId(orderId: string) {
    const response = await apiClient.get<ApiEnvelope<{ invoice: Invoice }>>(
      `/billing/order/${orderId}`
    );

    return response.data.data.invoice;
  },

  async getSummary(id: string) {
    const response = await apiClient.get<ApiEnvelope<{ summary: InvoiceSummary }>>(
      `/billing/${id}/summary`
    );

    return response.data.data.summary;
  },

  async getPayments(id: string) {
    const response = await apiClient.get<ApiEnvelope<{ payments: PaymentRecord[] }>>(
      `/billing/${id}/payments`
    );

    return response.data.data.payments;
  },

  async create(input: CreateInvoiceInput) {
    const response = await apiClient.post<ApiEnvelope<{ invoice: Invoice }>>("/billing", input);
    return response.data.data.invoice;
  },

  async recordPayment(id: string, input: RecordPaymentInput) {
    const response = await apiClient.post<ApiEnvelope<{ payment: PaymentRecord }>>(
      `/billing/${id}/payments`,
      input
    );

    return response.data.data.payment;
  },

  async void(id: string, input: VoidInvoiceInput) {
    const response = await apiClient.post<ApiEnvelope<{ invoice: Invoice }>>(
      `/billing/${id}/void`,
      input
    );

    return response.data.data.invoice;
  },
};

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { billingService } from "../services/billingService";
import type {
  CreateInvoiceInput,
  ListInvoicesParams,
  RecordPaymentInput,
  VoidInvoiceInput,
} from "../types/billing.types";

export const billingKeys = {
  all: ["invoices"] as const,
  list: (params: ListInvoicesParams) => [...billingKeys.all, "list", params] as const,
  detail: (id: string) => [...billingKeys.all, "detail", id] as const,
};

export const useInvoicesQuery = (params: ListInvoicesParams) =>
  useQuery({
    queryKey: billingKeys.list(params),
    queryFn: () => billingService.list(params),
    placeholderData: (previousData) => previousData,
  });

export const useInvoiceQuery = (id: string | null) =>
  useQuery({
    queryKey: billingKeys.detail(id ?? ""),
    queryFn: () => billingService.get(id as string),
    enabled: Boolean(id),
  });

export const useCreateInvoice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateInvoiceInput) => billingService.create(input),
    onSuccess: () => {
      toast.success("Invoice created successfully.");
      void queryClient.invalidateQueries({ queryKey: billingKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useRecordPayment = (invoiceId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: RecordPaymentInput) => billingService.recordPayment(invoiceId, input),
    onSuccess: () => {
      toast.success("Payment recorded.");
      void queryClient.invalidateQueries({ queryKey: billingKeys.detail(invoiceId) });
      void queryClient.invalidateQueries({ queryKey: billingKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useVoidInvoice = (invoiceId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: VoidInvoiceInput) => billingService.void(invoiceId, input),
    onSuccess: () => {
      toast.success("Invoice voided.");
      void queryClient.invalidateQueries({ queryKey: billingKeys.detail(invoiceId) });
      void queryClient.invalidateQueries({ queryKey: billingKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

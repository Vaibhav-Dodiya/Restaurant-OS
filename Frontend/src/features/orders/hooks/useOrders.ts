import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { orderService } from "../services/orderService";
import type {
  CreateOrderInput,
  CreateOrderItemInput,
  ListOrdersParams,
  OrderStatus,
} from "../types/order.types";

export const orderKeys = {
  all: ["orders"] as const,
  list: (params: ListOrdersParams) => [...orderKeys.all, "list", params] as const,
  detail: (id: string) => [...orderKeys.all, "detail", id] as const,
};

export const useOrdersQuery = (params: ListOrdersParams) =>
  useQuery({
    queryKey: orderKeys.list(params),
    queryFn: () => orderService.list(params),
    placeholderData: (previousData) => previousData,
  });

export const useOrderQuery = (id: string | null) =>
  useQuery({
    queryKey: orderKeys.detail(id ?? ""),
    queryFn: () => orderService.get(id as string),
    enabled: Boolean(id),
  });

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateOrderInput) => orderService.create(input),
    onSuccess: () => {
      toast.success("Order created successfully.");
      void queryClient.invalidateQueries({ queryKey: orderKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, items }: { id: string; items: CreateOrderItemInput[] }) =>
      orderService.update(id, { items }),
    onSuccess: () => {
      toast.success("Order updated successfully.");
      void queryClient.invalidateQueries({ queryKey: orderKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      orderService.updateStatus(id, status),
    onSuccess: () => {
      toast.success("Order status updated.");
      void queryClient.invalidateQueries({ queryKey: orderKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => orderService.remove(id),
    onSuccess: () => {
      toast.success("Order removed.");
      void queryClient.invalidateQueries({ queryKey: orderKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

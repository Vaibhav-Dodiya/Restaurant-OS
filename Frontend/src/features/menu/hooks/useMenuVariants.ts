import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { variantService } from "../services/menuService";
import type { CreateVariantInput, ListNestedParams, UpdateVariantInput } from "../types/menu.types";

export const variantKeys = {
  all: (menuItemId: string) => ["menu-variants", menuItemId] as const,
  list: (menuItemId: string, params: ListNestedParams) =>
    [...variantKeys.all(menuItemId), "list", params] as const,
};

export const useVariantsQuery = (menuItemId: string, params: ListNestedParams) =>
  useQuery({
    queryKey: variantKeys.list(menuItemId, params),
    queryFn: () => variantService.list(menuItemId, params),
    enabled: Boolean(menuItemId),
    placeholderData: (previousData) => previousData,
  });

export const useCreateVariant = (menuItemId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateVariantInput) => variantService.create(menuItemId, input),
    onSuccess: () => {
      toast.success("Variant created successfully.");
      void queryClient.invalidateQueries({ queryKey: variantKeys.all(menuItemId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateVariant = (menuItemId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateVariantInput }) =>
      variantService.update(id, input),
    onSuccess: () => {
      toast.success("Variant updated successfully.");
      void queryClient.invalidateQueries({ queryKey: variantKeys.all(menuItemId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useDeleteVariant = (menuItemId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => variantService.remove(id),
    onSuccess: () => {
      toast.success("Variant removed.");
      void queryClient.invalidateQueries({ queryKey: variantKeys.all(menuItemId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

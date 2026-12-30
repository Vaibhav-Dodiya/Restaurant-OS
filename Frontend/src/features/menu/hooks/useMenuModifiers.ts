import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { modifierService } from "../services/menuService";
import type { CreateModifierInput, ListNestedParams, UpdateModifierInput } from "../types/menu.types";

export const modifierKeys = {
  all: (modifierGroupId: string) => ["menu-modifiers", modifierGroupId] as const,
  list: (modifierGroupId: string, params: ListNestedParams) =>
    [...modifierKeys.all(modifierGroupId), "list", params] as const,
};

export const useModifiersQuery = (modifierGroupId: string, params: ListNestedParams) =>
  useQuery({
    queryKey: modifierKeys.list(modifierGroupId, params),
    queryFn: () => modifierService.list(modifierGroupId, params),
    enabled: Boolean(modifierGroupId),
    placeholderData: (previousData) => previousData,
  });

export const useCreateModifier = (modifierGroupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateModifierInput) => modifierService.create(modifierGroupId, input),
    onSuccess: () => {
      toast.success("Modifier created successfully.");
      void queryClient.invalidateQueries({ queryKey: modifierKeys.all(modifierGroupId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateModifier = (modifierGroupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateModifierInput }) =>
      modifierService.update(id, input),
    onSuccess: () => {
      toast.success("Modifier updated successfully.");
      void queryClient.invalidateQueries({ queryKey: modifierKeys.all(modifierGroupId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateModifierAvailability = (modifierGroupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isAvailable }: { id: string; isAvailable: boolean }) =>
      modifierService.updateAvailability(id, isAvailable),
    onSuccess: () => {
      toast.success("Availability updated.");
      void queryClient.invalidateQueries({ queryKey: modifierKeys.all(modifierGroupId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useDeleteModifier = (modifierGroupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => modifierService.remove(id),
    onSuccess: () => {
      toast.success("Modifier removed.");
      void queryClient.invalidateQueries({ queryKey: modifierKeys.all(modifierGroupId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { modifierGroupService } from "../services/menuService";
import type {
  CreateModifierGroupInput,
  ListNestedParams,
  UpdateModifierGroupInput,
} from "../types/menu.types";

export const modifierGroupKeys = {
  all: (menuItemId: string) => ["menu-modifier-groups", menuItemId] as const,
  list: (menuItemId: string, params: ListNestedParams) =>
    [...modifierGroupKeys.all(menuItemId), "list", params] as const,
};

export const useModifierGroupsQuery = (menuItemId: string, params: ListNestedParams) =>
  useQuery({
    queryKey: modifierGroupKeys.list(menuItemId, params),
    queryFn: () => modifierGroupService.list(menuItemId, params),
    enabled: Boolean(menuItemId),
    placeholderData: (previousData) => previousData,
  });

export const useCreateModifierGroup = (menuItemId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateModifierGroupInput) => modifierGroupService.create(menuItemId, input),
    onSuccess: () => {
      toast.success("Modifier group created successfully.");
      void queryClient.invalidateQueries({ queryKey: modifierGroupKeys.all(menuItemId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateModifierGroup = (menuItemId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateModifierGroupInput }) =>
      modifierGroupService.update(id, input),
    onSuccess: () => {
      toast.success("Modifier group updated successfully.");
      void queryClient.invalidateQueries({ queryKey: modifierGroupKeys.all(menuItemId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useDeleteModifierGroup = (menuItemId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => modifierGroupService.remove(id),
    onSuccess: () => {
      toast.success("Modifier group removed.");
      void queryClient.invalidateQueries({ queryKey: modifierGroupKeys.all(menuItemId) });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

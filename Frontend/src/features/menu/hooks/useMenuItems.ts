import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { menuItemService } from "../services/menuService";
import type { CreateMenuItemInput, ListItemsParams, UpdateMenuItemInput } from "../types/menu.types";

export const menuItemKeys = {
  all: ["menu-items"] as const,
  list: (params: ListItemsParams) => [...menuItemKeys.all, "list", params] as const,
};

export const useMenuItemsQuery = (params: ListItemsParams) =>
  useQuery({
    queryKey: menuItemKeys.list(params),
    queryFn: () => menuItemService.list(params),
    placeholderData: (previousData) => previousData,
  });

export const useCreateMenuItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateMenuItemInput) => menuItemService.create(input),
    onSuccess: () => {
      toast.success("Menu item created successfully.");
      void queryClient.invalidateQueries({ queryKey: menuItemKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateMenuItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateMenuItemInput }) =>
      menuItemService.update(id, input),
    onSuccess: () => {
      toast.success("Menu item updated successfully.");
      void queryClient.invalidateQueries({ queryKey: menuItemKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateMenuItemAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isAvailable }: { id: string; isAvailable: boolean }) =>
      menuItemService.updateAvailability(id, isAvailable),
    onSuccess: () => {
      toast.success("Availability updated.");
      void queryClient.invalidateQueries({ queryKey: menuItemKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useDeleteMenuItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => menuItemService.remove(id),
    onSuccess: () => {
      toast.success("Menu item removed.");
      void queryClient.invalidateQueries({ queryKey: menuItemKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

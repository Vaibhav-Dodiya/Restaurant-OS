import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { categoryService } from "../services/menuService";
import type {
  CreateCategoryInput,
  ListCategoriesParams,
  UpdateCategoryInput,
} from "../types/menu.types";

export const categoryKeys = {
  all: ["menu-categories"] as const,
  list: (params: ListCategoriesParams) => [...categoryKeys.all, "list", params] as const,
};

export const useCategoriesQuery = (params: ListCategoriesParams) =>
  useQuery({
    queryKey: categoryKeys.list(params),
    queryFn: () => categoryService.list(params),
    placeholderData: (previousData) => previousData,
  });

export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateCategoryInput) => categoryService.create(input),
    onSuccess: () => {
      toast.success("Category created successfully.");
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCategoryInput }) =>
      categoryService.update(id, input),
    onSuccess: () => {
      toast.success("Category updated successfully.");
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => categoryService.remove(id),
    onSuccess: () => {
      toast.success("Category removed.");
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

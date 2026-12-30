import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { tableService } from "../services/tableService";
import type {
  CreateTableInput,
  ListTablesParams,
  TableStatus,
  UpdateTableInput,
} from "../types/table.types";

export const tableKeys = {
  all: ["tables"] as const,
  list: (params: ListTablesParams) => [...tableKeys.all, "list", params] as const,
};

export const useTablesQuery = (params: ListTablesParams) =>
  useQuery({
    queryKey: tableKeys.list(params),
    queryFn: () => tableService.list(params),
    placeholderData: (previousData) => previousData,
  });

export const useCreateTable = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTableInput) => tableService.create(input),
    onSuccess: () => {
      toast.success("Table created successfully.");
      void queryClient.invalidateQueries({ queryKey: tableKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateTable = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateTableInput }) =>
      tableService.update(id, input),
    onSuccess: () => {
      toast.success("Table updated successfully.");
      void queryClient.invalidateQueries({ queryKey: tableKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateTableStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TableStatus }) =>
      tableService.updateStatus(id, status),
    onSuccess: () => {
      toast.success("Table status updated.");
      void queryClient.invalidateQueries({ queryKey: tableKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useDeleteTable = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => tableService.remove(id),
    onSuccess: () => {
      toast.success("Table removed.");
      void queryClient.invalidateQueries({ queryKey: tableKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

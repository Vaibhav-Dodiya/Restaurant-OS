import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";
import { tableService } from "@/features/tables/services/tableService";

import { kitchenService } from "../services/kitchenService";
import type { KitchenTicketStatus, ListKitchenTicketsParams } from "../types/kitchen.types";

export const kitchenKeys = {
  all: ["kitchen-tickets"] as const,
  list: (params: ListKitchenTicketsParams) => [...kitchenKeys.all, "list", params] as const,
};

const BOARD_PARAMS: ListKitchenTicketsParams = { page: 1, limit: 100 };

export const useKitchenTicketsQuery = () =>
  useQuery({
    queryKey: kitchenKeys.list(BOARD_PARAMS),
    queryFn: () => kitchenService.list(BOARD_PARAMS),
    refetchInterval: 8000,
  });

export const useTableLabels = () => {
  const query = useQuery({
    queryKey: ["tables", "lookup-for-kitchen"],
    queryFn: () => tableService.list({ limit: 100 }),
    staleTime: 60_000,
  });

  const labelFor = (tableId: string | null) => {
    if (!tableId) return null;
    return query.data?.data.find((table) => table.id === tableId)?.tableNumber ?? null;
  };

  return { labelFor };
};

export const useUpdateTicketStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: KitchenTicketStatus }) =>
      kitchenService.updateTicketStatus(id, status),
    onSuccess: () => {
      toast.success("Ticket status updated.");
      void queryClient.invalidateQueries({ queryKey: kitchenKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateItemStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ticketId,
      itemId,
      status,
    }: {
      ticketId: string;
      itemId: string;
      status: KitchenTicketStatus;
    }) => kitchenService.updateItemStatus(ticketId, itemId, status),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: kitchenKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

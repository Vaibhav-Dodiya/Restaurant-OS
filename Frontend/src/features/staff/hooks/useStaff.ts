import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/lib/apiClient";

import { staffService } from "../services/staffService";
import type { CreateStaffInput, ListStaffParams, StaffRole, UpdateStaffInput } from "../types/staff.types";

export const staffKeys = {
  all: ["staff"] as const,
  list: (params: ListStaffParams) => [...staffKeys.all, "list", params] as const,
};

export const useStaffQuery = (params: ListStaffParams) =>
  useQuery({
    queryKey: staffKeys.list(params),
    queryFn: () => staffService.list(params),
    placeholderData: (previousData) => previousData,
  });

export const useAvailableRoles = () =>
  useQuery({
    queryKey: staffKeys.list({ limit: 100 }),
    queryFn: () => staffService.list({ limit: 100 }),
    staleTime: 60_000,
    select: (data): StaffRole[] => {
      const roleMap = new Map<string, StaffRole>();

      data.data.forEach((member) => {
        roleMap.set(member.role.id, member.role);
      });

      return Array.from(roleMap.values());
    },
  });

export const useCreateStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateStaffInput) => staffService.create(input),
    onSuccess: () => {
      toast.success("Staff member created successfully.");
      void queryClient.invalidateQueries({ queryKey: staffKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateStaffInput }) =>
      staffService.update(id, input),
    onSuccess: () => {
      toast.success("Staff member updated successfully.");
      void queryClient.invalidateQueries({ queryKey: staffKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

export const useUpdateStaffStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      staffService.updateStatus(id, isActive),
    onSuccess: () => {
      toast.success("Staff status updated.");
      void queryClient.invalidateQueries({ queryKey: staffKeys.all });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
};

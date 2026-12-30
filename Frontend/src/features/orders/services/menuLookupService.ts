import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope, PaginationMeta } from "@/lib/apiTypes";

import type {
  MenuItemLookup,
  MenuVariantLookup,
  ModifierGroupLookup,
  ModifierLookup,
} from "../types/menuLookup.types";

type ListResult<T> = { data: T[]; pagination: PaginationMeta };

export const menuLookupService = {
  async listAvailableItems(search?: string) {
    const response = await apiClient.get<ApiEnvelope<ListResult<MenuItemLookup>>>(
      "/menu/items",
      { params: { limit: 50, isAvailable: true, search: search || undefined } }
    );

    return response.data.data.data;
  },

  async listVariants(menuItemId: string) {
    const response = await apiClient.get<ApiEnvelope<ListResult<MenuVariantLookup>>>(
      `/menu/items/${menuItemId}/variants`,
      { params: { limit: 50 } }
    );

    return response.data.data.data;
  },

  async listModifierGroups(menuItemId: string) {
    const response = await apiClient.get<ApiEnvelope<ListResult<ModifierGroupLookup>>>(
      `/menu/items/${menuItemId}/modifier-groups`,
      { params: { limit: 50 } }
    );

    return response.data.data.data;
  },

  async listModifiers(modifierGroupId: string) {
    const response = await apiClient.get<ApiEnvelope<ListResult<ModifierLookup>>>(
      `/menu/modifier-groups/${modifierGroupId}/modifiers`,
      { params: { limit: 50 } }
    );

    return response.data.data.data;
  },
};

import { apiClient } from "@/lib/apiClient";
import type { ApiEnvelope, PaginationMeta } from "@/lib/apiTypes";

import type {
  CreateCategoryInput,
  CreateMenuItemInput,
  CreateModifierGroupInput,
  CreateModifierInput,
  CreateVariantInput,
  ListCategoriesParams,
  ListItemsParams,
  ListNestedParams,
  MenuCategory,
  MenuItem,
  MenuVariant,
  Modifier,
  ModifierGroup,
  UpdateCategoryInput,
  UpdateMenuItemInput,
  UpdateModifierGroupInput,
  UpdateModifierInput,
  UpdateVariantInput,
} from "../types/menu.types";

export const categoryService = {
  async list(params: ListCategoriesParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ data: MenuCategory[]; pagination: PaginationMeta }>
    >("/menu/categories", { params });
    return response.data.data;
  },
  async create(input: CreateCategoryInput) {
    const response = await apiClient.post<ApiEnvelope<{ category: MenuCategory }>>(
      "/menu/categories",
      input
    );
    return response.data.data.category;
  },
  async update(id: string, input: UpdateCategoryInput) {
    const response = await apiClient.patch<ApiEnvelope<{ category: MenuCategory }>>(
      `/menu/categories/${id}`,
      input
    );
    return response.data.data.category;
  },
  async remove(id: string) {
    await apiClient.delete<ApiEnvelope<{ deleted: true }>>(`/menu/categories/${id}`);
  },
};

export const menuItemService = {
  async list(params: ListItemsParams) {
    const response = await apiClient.get<ApiEnvelope<{ data: MenuItem[]; pagination: PaginationMeta }>>(
      "/menu/items",
      { params }
    );
    return response.data.data;
  },
  async create(input: CreateMenuItemInput) {
    const response = await apiClient.post<ApiEnvelope<{ item: MenuItem }>>("/menu/items", input);
    return response.data.data.item;
  },
  async update(id: string, input: UpdateMenuItemInput) {
    const response = await apiClient.patch<ApiEnvelope<{ item: MenuItem }>>(
      `/menu/items/${id}`,
      input
    );
    return response.data.data.item;
  },
  async updateAvailability(id: string, isAvailable: boolean) {
    const response = await apiClient.patch<ApiEnvelope<{ item: MenuItem }>>(
      `/menu/items/${id}/availability`,
      { isAvailable }
    );
    return response.data.data.item;
  },
  async remove(id: string) {
    await apiClient.delete<ApiEnvelope<{ deleted: true }>>(`/menu/items/${id}`);
  },
};

export const variantService = {
  async list(menuItemId: string, params: ListNestedParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ data: MenuVariant[]; pagination: PaginationMeta }>
    >(`/menu/items/${menuItemId}/variants`, { params });
    return response.data.data;
  },
  async create(menuItemId: string, input: CreateVariantInput) {
    const response = await apiClient.post<ApiEnvelope<{ variant: MenuVariant }>>(
      `/menu/items/${menuItemId}/variants`,
      input
    );
    return response.data.data.variant;
  },
  async update(id: string, input: UpdateVariantInput) {
    const response = await apiClient.patch<ApiEnvelope<{ variant: MenuVariant }>>(
      `/menu/variants/${id}`,
      input
    );
    return response.data.data.variant;
  },
  async remove(id: string) {
    await apiClient.delete<ApiEnvelope<{ deleted: true }>>(`/menu/variants/${id}`);
  },
};

export const modifierGroupService = {
  async list(menuItemId: string, params: ListNestedParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ data: ModifierGroup[]; pagination: PaginationMeta }>
    >(`/menu/items/${menuItemId}/modifier-groups`, { params });
    return response.data.data;
  },
  async create(menuItemId: string, input: CreateModifierGroupInput) {
    const response = await apiClient.post<ApiEnvelope<{ modifierGroup: ModifierGroup }>>(
      `/menu/items/${menuItemId}/modifier-groups`,
      input
    );
    return response.data.data.modifierGroup;
  },
  async update(id: string, input: UpdateModifierGroupInput) {
    const response = await apiClient.patch<ApiEnvelope<{ modifierGroup: ModifierGroup }>>(
      `/menu/modifier-groups/${id}`,
      input
    );
    return response.data.data.modifierGroup;
  },
  async remove(id: string) {
    await apiClient.delete<ApiEnvelope<{ deleted: true }>>(`/menu/modifier-groups/${id}`);
  },
};

export const modifierService = {
  async list(modifierGroupId: string, params: ListNestedParams) {
    const response = await apiClient.get<
      ApiEnvelope<{ data: Modifier[]; pagination: PaginationMeta }>
    >(`/menu/modifier-groups/${modifierGroupId}/modifiers`, { params });
    return response.data.data;
  },
  async create(modifierGroupId: string, input: CreateModifierInput) {
    const response = await apiClient.post<ApiEnvelope<{ modifier: Modifier }>>(
      `/menu/modifier-groups/${modifierGroupId}/modifiers`,
      input
    );
    return response.data.data.modifier;
  },
  async update(id: string, input: UpdateModifierInput) {
    const response = await apiClient.patch<ApiEnvelope<{ modifier: Modifier }>>(
      `/menu/modifiers/${id}`,
      input
    );
    return response.data.data.modifier;
  },
  async updateAvailability(id: string, isAvailable: boolean) {
    const response = await apiClient.patch<ApiEnvelope<{ modifier: Modifier }>>(
      `/menu/modifiers/${id}/availability`,
      { isAvailable }
    );
    return response.data.data.modifier;
  },
  async remove(id: string) {
    await apiClient.delete<ApiEnvelope<{ deleted: true }>>(`/menu/modifiers/${id}`);
  },
};

import { useQuery } from "@tanstack/react-query";

import { menuLookupService } from "../services/menuLookupService";

export const menuLookupKeys = {
  items: (search: string) => ["menu-lookup", "items", search] as const,
  variants: (menuItemId: string) => ["menu-lookup", "variants", menuItemId] as const,
  modifierGroups: (menuItemId: string) => ["menu-lookup", "modifier-groups", menuItemId] as const,
  modifiers: (modifierGroupId: string) => ["menu-lookup", "modifiers", modifierGroupId] as const,
};

export const useAvailableMenuItems = (search: string) =>
  useQuery({
    queryKey: menuLookupKeys.items(search),
    queryFn: () => menuLookupService.listAvailableItems(search),
  });

export const useMenuItemVariants = (menuItemId: string | null) =>
  useQuery({
    queryKey: menuLookupKeys.variants(menuItemId ?? ""),
    queryFn: () => menuLookupService.listVariants(menuItemId as string),
    enabled: Boolean(menuItemId),
  });

export const useMenuItemModifierGroups = (menuItemId: string | null) =>
  useQuery({
    queryKey: menuLookupKeys.modifierGroups(menuItemId ?? ""),
    queryFn: () => menuLookupService.listModifierGroups(menuItemId as string),
    enabled: Boolean(menuItemId),
  });

export const useModifierGroupModifiers = (modifierGroupId: string | null) =>
  useQuery({
    queryKey: menuLookupKeys.modifiers(modifierGroupId ?? ""),
    queryFn: () => menuLookupService.listModifiers(modifierGroupId as string),
    enabled: Boolean(modifierGroupId),
  });

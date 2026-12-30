// Minimal read-only types used only by the order-creation item picker.
// Intentionally separate from the Menu Management feature to avoid coupling.

export type MenuItemLookup = {
  id: string;
  name: string;
  description: string | null;
  isAvailable: boolean;
  categoryId: string;
  category: { id: string; name: string };
};

export type MenuVariantLookup = {
  id: string;
  menuItemId: string;
  name: string;
  price: string;
  isDefault: boolean;
};

export type ModifierGroupLookup = {
  id: string;
  menuItemId: string;
  name: string;
  isRequired: boolean;
  minSelect: number;
  maxSelect: number;
};

export type ModifierLookup = {
  id: string;
  modifierGroupId: string;
  name: string;
  priceAdjustment: string;
  isAvailable: boolean;
};

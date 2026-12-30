export type MenuCategory = {
  id: string;
  name: string;
  description: string | null;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type MenuItem = {
  id: string;
  categoryId: string;
  category: { id: string; name: string };
  name: string;
  description: string | null;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
};

export type MenuVariant = {
  id: string;
  menuItemId: string;
  menuItem: { id: string; name: string; isAvailable: boolean; deletedAt: string | null };
  name: string;
  price: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ModifierGroup = {
  id: string;
  menuItemId: string;
  menuItem: { id: string; name: string; isAvailable: boolean; deletedAt: string | null };
  name: string;
  isRequired: boolean;
  minSelect: number;
  maxSelect: number;
  createdAt: string;
  updatedAt: string;
};

export type Modifier = {
  id: string;
  modifierGroupId: string;
  modifierGroup: {
    id: string;
    name: string;
    deletedAt: string | null;
    menuItem: { id: string; name: string; isAvailable: boolean; deletedAt: string | null };
  };
  name: string;
  priceAdjustment: string;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ListCategoriesParams = {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
};

export type ListItemsParams = {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  isAvailable?: boolean;
};

export type ListNestedParams = {
  page?: number;
  limit?: number;
};

export type CreateCategoryInput = {
  name: string;
  description?: string;
  displayOrder?: number;
  isActive?: boolean;
};

export type UpdateCategoryInput = Partial<CreateCategoryInput>;

export type CreateMenuItemInput = {
  categoryId: string;
  name: string;
  description?: string;
};

export type UpdateMenuItemInput = Partial<CreateMenuItemInput>;

export type CreateVariantInput = {
  name: string;
  price: number;
  isDefault?: boolean;
};

export type UpdateVariantInput = Partial<CreateVariantInput>;

export type CreateModifierGroupInput = {
  name: string;
  isRequired?: boolean;
  minSelect?: number;
  maxSelect?: number;
};

export type UpdateModifierGroupInput = Partial<CreateModifierGroupInput>;

export type CreateModifierInput = {
  name: string;
  priceAdjustment?: number;
  isAvailable?: boolean;
};

export type UpdateModifierInput = Partial<CreateModifierInput>;

export type PermissionAction =
  | "staff.manage"
  | "menu.edit"
  | "tables.manage"
  | "tables.updateStatus"
  | "orders.create"
  | "orders.viewKitchen"
  | "orders.markReady"
  | "orders.delete"
  | "billing.generate"
  | "billing.voidDiscount"
  | "reports.view"
  | "reports.export"
  | "settings.organization";

const ALL_PERMISSIONS: PermissionAction[] = [
  "staff.manage",
  "menu.edit",
  "tables.manage",
  "tables.updateStatus",
  "orders.create",
  "orders.viewKitchen",
  "orders.markReady",
  "orders.delete",
  "billing.generate",
  "billing.voidDiscount",
  "reports.view",
  "reports.export",
  "settings.organization",
];

export const ROLE_PERMISSIONS: Record<string, PermissionAction[]> = {
  ADMIN: ALL_PERMISSIONS,
  MANAGER: [
    "staff.manage",
    "menu.edit",
    "tables.manage",
    "tables.updateStatus",
    "orders.create",
    "orders.viewKitchen",
    "orders.markReady",
    "orders.delete",
    "billing.generate",
    "billing.voidDiscount",
    "reports.view",
    "reports.export",
  ],
  WAITER: ["tables.updateStatus", "orders.create", "orders.viewKitchen"],
};

export const hasPermission = (roleName: string | undefined, action: PermissionAction): boolean =>
  Boolean(roleName && ROLE_PERMISSIONS[roleName]?.includes(action));

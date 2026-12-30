export type OrderType = "DINE_IN" | "TAKEAWAY" | "DELIVERY";

export type OrderStatus =
  | "PENDING"
  | "ACCEPTED"
  | "PREPARING"
  | "READY"
  | "SERVED"
  | "COMPLETED"
  | "PAID"
  | "CANCELLED";

export const ORDER_STATUS_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["ACCEPTED", "CANCELLED"],
  ACCEPTED: ["PREPARING", "CANCELLED"],
  PREPARING: ["READY", "CANCELLED"],
  READY: ["SERVED", "CANCELLED"],
  SERVED: ["COMPLETED"],
  COMPLETED: [],
  PAID: [],
  CANCELLED: [],
};

// Mirrors the backend's ORDER_ACCESS.STATUS (order.service.ts): which roles
// may set an order TO this status. Used to filter which "Mark as ..."
// buttons a role actually sees, instead of showing one the backend would
// reject.
export const ORDER_STATUS_ROLE_ACCESS: Record<OrderStatus, string[]> = {
  PENDING: [],
  ACCEPTED: ["ADMIN", "MANAGER"],
  PREPARING: ["ADMIN", "MANAGER", "CHEF"],
  READY: ["ADMIN", "MANAGER", "CHEF"],
  SERVED: ["ADMIN", "MANAGER", "WAITER"],
  COMPLETED: ["ADMIN", "MANAGER", "WAITER"],
  PAID: [],
  CANCELLED: ["ADMIN", "MANAGER", "WAITER"],
};

export type OrderItemModifier = {
  id: string;
  orderItemId: string;
  modifierId: string;
  priceAdjustment: string;
  createdAt: string;
  modifier: {
    id: string;
    name: string;
    priceAdjustment: string;
    isAvailable: boolean;
    deletedAt: string | null;
    modifierGroup: {
      id: string;
      name: string;
      deletedAt: string | null;
      menuItemId: string;
    };
  };
};

export type OrderItem = {
  id: string;
  orderId: string;
  variantId: string;
  quantity: number;
  price: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  variant: {
    id: string;
    name: string;
    price: string;
    isDefault: boolean;
    deletedAt: string | null;
    menuItem: {
      id: string;
      name: string;
      isAvailable: boolean;
      deletedAt: string | null;
    };
  };
  modifiers: OrderItemModifier[];
};

export type OrderEmployee = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  isActive: boolean;
  role: { id: string; name: string; description: string | null };
};

export type OrderCustomer = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  loyaltyPoints: number;
  lastVisit: string | null;
  totalOrders: number;
  deletedAt: string | null;
} | null;

export type OrderTable = {
  id: string;
  tableNumber: string;
  floor: string | null;
  capacity: number;
  status: string;
  deletedAt: string | null;
} | null;

export type Order = {
  id: string;
  tableId: string | null;
  customerId: string | null;
  employeeId: string;
  orderType: OrderType;
  status: OrderStatus;
  totalAmount: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  employee: OrderEmployee;
  customer: OrderCustomer;
  table: OrderTable;
  items: OrderItem[];
};

export type ListOrdersParams = {
  page?: number;
  limit?: number;
  status?: OrderStatus;
  orderType?: OrderType;
  tableId?: string;
  employeeId?: string;
};

export type CreateOrderItemInput = {
  variantId: string;
  quantity: number;
  modifierIds?: string[];
  notes?: string;
};

export type CreateOrderInput = {
  orderType: OrderType;
  tableId?: string;
  items: CreateOrderItemInput[];
};

// Local-only draft of a cart line while building a new order in the UI.
export type DraftOrderItem = {
  key: string;
  variantId: string;
  variantName: string;
  menuItemName: string;
  unitPrice: number;
  quantity: number;
  modifierIds: string[];
  modifierLabel: string;
  modifierTotal: number;
  notes?: string;
};

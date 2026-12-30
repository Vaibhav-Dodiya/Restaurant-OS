import type { LucideIcon } from "lucide-react";

export type MetricTrend = "up" | "down" | "flat";

export type DashboardMetric = {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: MetricTrend;
  changePercent?: number;
  comparisonLabel?: string;
};

export type RevenueRange = "daily" | "weekly" | "monthly";

export type RevenuePoint = {
  label: string;
  revenue: number;
};

export type OrderStatus =
  | "NEW"
  | "PREPARING"
  | "READY"
  | "SERVED"
  | "COMPLETED"
  | "CANCELLED";

export type OrderStatusBreakdown = {
  status: OrderStatus;
  count: number;
};

export type TableOverviewData = {
  total: number;
  available: number;
  occupied: number;
  reserved: number;
};

export type OrderType = "Dine-in" | "Takeaway" | "Delivery";

export type RecentOrder = {
  id: string;
  tableNumber: string | null;
  orderType: OrderType;
  itemsCount: number;
  amount: number;
  status: OrderStatus;
  placedAt: string;
};

export type ActivityType =
  | "new_order"
  | "order_delay"
  | "payment_due"
  | "payment_completed"
  | "system";

export type ActivityItem = {
  id: string;
  type: ActivityType;
  message: string;
  time: string;
};

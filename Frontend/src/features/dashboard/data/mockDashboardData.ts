import {
  Banknote,
  Clock3,
  ReceiptText,
  ShoppingBag,
  Table2,
  Wallet,
} from "lucide-react";

import type {
  ActivityItem,
  DashboardMetric,
  OrderStatusBreakdown,
  RecentOrder,
  RevenuePoint,
  RevenueRange,
  TableOverviewData,
} from "../types/dashboard.types";

// --------------------------------------------------------------------------
// Temporary mock data for frontend UI demonstration only.
// This is NOT live restaurant data — replace with real API responses when
// backend integration begins.
// --------------------------------------------------------------------------

export const MOCK_DASHBOARD_METRICS: DashboardMetric[] = [
  {
    id: "revenue",
    label: "Today's Revenue",
    value: "₹48,250",
    icon: Banknote,
    trend: "up",
    changePercent: 12.4,
    comparisonLabel: "vs. yesterday",
  },
  {
    id: "orders",
    label: "Total Orders",
    value: "186",
    icon: ShoppingBag,
    trend: "up",
    changePercent: 8.1,
    comparisonLabel: "vs. yesterday",
  },
  {
    id: "occupied-tables",
    label: "Occupied Tables",
    value: "14 / 20",
    icon: Table2,
  },
  {
    id: "pending-orders",
    label: "Pending Orders",
    value: "9",
    icon: Clock3,
    trend: "down",
    changePercent: 3.2,
    comparisonLabel: "vs. yesterday",
  },
  {
    id: "average-order-value",
    label: "Average Order Value",
    value: "₹596",
    icon: ReceiptText,
    trend: "up",
    changePercent: 4.6,
    comparisonLabel: "vs. yesterday",
  },
  {
    id: "payments-collected",
    label: "Payments Collected",
    value: "₹44,980",
    icon: Wallet,
    trend: "up",
    changePercent: 9.8,
    comparisonLabel: "vs. yesterday",
  },
];

const REVENUE_DATA_BY_RANGE: Record<RevenueRange, RevenuePoint[]> = {
  daily: [
    { label: "8 AM", revenue: 2100 },
    { label: "10 AM", revenue: 3400 },
    { label: "12 PM", revenue: 7600 },
    { label: "2 PM", revenue: 6200 },
    { label: "4 PM", revenue: 3800 },
    { label: "6 PM", revenue: 8300 },
    { label: "8 PM", revenue: 11400 },
    { label: "10 PM", revenue: 5450 },
  ],
  weekly: [
    { label: "Mon", revenue: 32400 },
    { label: "Tue", revenue: 28700 },
    { label: "Wed", revenue: 35200 },
    { label: "Thu", revenue: 31100 },
    { label: "Fri", revenue: 46800 },
    { label: "Sat", revenue: 58200 },
    { label: "Sun", revenue: 48250 },
  ],
  monthly: [
    { label: "Week 1", revenue: 198400 },
    { label: "Week 2", revenue: 212600 },
    { label: "Week 3", revenue: 187300 },
    { label: "Week 4", revenue: 231900 },
  ],
};

export const getMockRevenueData = (range: RevenueRange): RevenuePoint[] =>
  REVENUE_DATA_BY_RANGE[range];

export const MOCK_ORDER_STATUS_BREAKDOWN: OrderStatusBreakdown[] = [
  { status: "NEW", count: 9 },
  { status: "PREPARING", count: 14 },
  { status: "READY", count: 6 },
  { status: "SERVED", count: 11 },
  { status: "COMPLETED", count: 138 },
  { status: "CANCELLED", count: 8 },
];

export const MOCK_TABLE_OVERVIEW: TableOverviewData = {
  total: 20,
  available: 4,
  occupied: 14,
  reserved: 2,
};

export const MOCK_RECENT_ORDERS: RecentOrder[] = [
  {
    id: "ORD-1042",
    tableNumber: "T-12",
    orderType: "Dine-in",
    itemsCount: 4,
    amount: 1240,
    status: "PREPARING",
    placedAt: "2026-12-25T11:52:00",
  },
  {
    id: "ORD-1041",
    tableNumber: "T-05",
    orderType: "Dine-in",
    itemsCount: 2,
    amount: 680,
    status: "READY",
    placedAt: "2026-12-25T11:45:00",
  },
  {
    id: "ORD-1040",
    tableNumber: null,
    orderType: "Delivery",
    itemsCount: 6,
    amount: 2150,
    status: "NEW",
    placedAt: "2026-12-25T11:38:00",
  },
  {
    id: "ORD-1039",
    tableNumber: "T-08",
    orderType: "Dine-in",
    itemsCount: 3,
    amount: 940,
    status: "SERVED",
    placedAt: "2026-12-25T11:20:00",
  },
  {
    id: "ORD-1038",
    tableNumber: null,
    orderType: "Takeaway",
    itemsCount: 1,
    amount: 320,
    status: "COMPLETED",
    placedAt: "2026-12-25T11:05:00",
  },
  {
    id: "ORD-1037",
    tableNumber: "T-02",
    orderType: "Dine-in",
    itemsCount: 5,
    amount: 1780,
    status: "COMPLETED",
    placedAt: "2026-12-25T10:48:00",
  },
];

export const MOCK_ACTIVITY_FEED: ActivityItem[] = [
  {
    id: "act-1",
    type: "new_order",
    message: "New order ORD-1042 placed on Table T-12.",
    time: "2 min ago",
  },
  {
    id: "act-2",
    type: "order_delay",
    message: "Order ORD-1033 is delayed in the kitchen by 10+ minutes.",
    time: "9 min ago",
  },
  {
    id: "act-3",
    type: "payment_completed",
    message: "Payment of ₹940 received for Table T-08.",
    time: "18 min ago",
  },
  {
    id: "act-4",
    type: "payment_due",
    message: "Bill for Table T-03 is awaiting payment.",
    time: "26 min ago",
  },
  {
    id: "act-5",
    type: "system",
    message: "Menu item 'Paneer Tikka' marked out of stock.",
    time: "44 min ago",
  },
];

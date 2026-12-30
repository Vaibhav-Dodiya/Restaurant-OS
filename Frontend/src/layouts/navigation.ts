import {
  BarChart3,
  BookOpen,
  ChefHat,
  ClipboardList,
  History,
  LayoutDashboard,
  Receipt,
  Settings,
  Table2,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  path: string;
  icon: LucideIcon;
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

export const OWNER_NAV_SECTIONS: NavSection[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", path: "/dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Restaurant Operations",
    items: [
      { label: "Orders", path: "/dashboard/orders", icon: ClipboardList },
      { label: "Kitchen Display", path: "/dashboard/kitchen", icon: ChefHat },
      { label: "Tables", path: "/dashboard/tables", icon: Table2 },
    ],
  },
  {
    label: "Management",
    items: [
      { label: "Menu Management", path: "/dashboard/menu", icon: BookOpen },
      { label: "Users & Staff", path: "/dashboard/staff", icon: Users },
      { label: "Billing & POS", path: "/dashboard/billing", icon: Receipt },
    ],
  },
  {
    label: "Insights",
    items: [{ label: "Reports", path: "/dashboard/reports", icon: BarChart3 }],
  },
  {
    label: "Administration",
    items: [{ label: "Organization Settings", path: "/dashboard/settings", icon: Settings }],
  },
];

export const MANAGER_NAV_SECTIONS: NavSection[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", path: "/manager", icon: LayoutDashboard }],
  },
  {
    label: "Restaurant Operations",
    items: [
      { label: "Orders", path: "/manager/orders", icon: ClipboardList },
      { label: "Kitchen Overview", path: "/manager/kitchen", icon: ChefHat },
      { label: "Tables", path: "/manager/tables", icon: Table2 },
      { label: "Menu Management", path: "/manager/menu", icon: BookOpen },
    ],
  },
  {
    label: "Management",
    items: [
      { label: "Users & Staff", path: "/manager/staff", icon: Users },
      { label: "Billing", path: "/manager/billing", icon: Receipt },
    ],
  },
  {
    label: "Analytics",
    items: [{ label: "Reports", path: "/manager/reports", icon: BarChart3 }],
  },
];

export const WAITER_NAV_SECTIONS: NavSection[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", path: "/waiter", icon: LayoutDashboard }],
  },
  {
    label: "Restaurant Operations",
    items: [
      { label: "Tables", path: "/waiter/tables", icon: Table2 },
      { label: "Create Order", path: "/waiter/create-order", icon: UtensilsCrossed },
      { label: "Active Orders", path: "/waiter/orders", icon: ClipboardList },
      { label: "Order History", path: "/waiter/orders/history", icon: History },
      { label: "Menu", path: "/waiter/menu", icon: BookOpen },
    ],
  },
];

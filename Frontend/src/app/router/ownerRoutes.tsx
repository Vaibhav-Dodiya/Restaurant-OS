import type { ReactElement } from "react";
import { Route } from "react-router-dom";

import { OwnerDashboard } from "@/features/dashboard/pages/OwnerDashboard";
import { BillingPage } from "@/features/billing/pages/BillingPage";
import { KitchenPage } from "@/features/kitchen/pages/KitchenPage";
import { MenuPage } from "@/features/menu/pages/MenuPage";
import { OrdersPage } from "@/features/orders/pages/OrdersPage";
import { ReportsPage } from "@/features/reports/pages/ReportsPage";
import { SettingsPage } from "@/features/settings/pages/SettingsPage";
import { StaffPage } from "@/features/staff/pages/StaffPage";
import { TablesPage } from "@/features/tables/pages/TablesPage";

export const OWNER_DASHBOARD_PATH = "/dashboard";

export const ownerChildRoutes: ReactElement[] = [
  <Route key="dashboard-index" index element={<OwnerDashboard />} />,
  <Route key="orders" path="orders" element={<OrdersPage />} />,
  <Route key="kitchen" path="kitchen" element={<KitchenPage />} />,
  <Route key="tables" path="tables" element={<TablesPage />} />,
  <Route key="menu" path="menu" element={<MenuPage />} />,
  <Route key="staff" path="staff" element={<StaffPage />} />,
  <Route key="billing" path="billing" element={<BillingPage />} />,
  <Route key="reports" path="reports" element={<ReportsPage />} />,
  <Route key="settings" path="settings" element={<SettingsPage />} />,
];

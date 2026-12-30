import type { ReactElement } from "react";
import { Route } from "react-router-dom";

import { ManagerDashboard } from "@/features/dashboard/pages/ManagerDashboard";
import { BillingPage } from "@/features/billing/pages/BillingPage";
import { KitchenPage } from "@/features/kitchen/pages/KitchenPage";
import { MenuPage } from "@/features/menu/pages/MenuPage";
import { OrdersPage } from "@/features/orders/pages/OrdersPage";
import { ReportsPage } from "@/features/reports/pages/ReportsPage";
import { StaffPage } from "@/features/staff/pages/StaffPage";
import { TablesPage } from "@/features/tables/pages/TablesPage";

export const MANAGER_DASHBOARD_PATH = "/manager";

export const managerChildRoutes: ReactElement[] = [
  <Route key="manager-dashboard-index" index element={<ManagerDashboard />} />,
  <Route key="manager-orders" path="orders" element={<OrdersPage />} />,
  <Route key="manager-kitchen" path="kitchen" element={<KitchenPage />} />,
  <Route key="manager-tables" path="tables" element={<TablesPage />} />,
  <Route key="manager-menu" path="menu" element={<MenuPage />} />,
  <Route key="manager-staff" path="staff" element={<StaffPage />} />,
  <Route key="manager-billing" path="billing" element={<BillingPage />} />,
  <Route key="manager-reports" path="reports" element={<ReportsPage />} />,
];

import type { ReactElement } from "react";
import { Route } from "react-router-dom";

import { WaiterDashboard } from "@/features/dashboard/pages/WaiterDashboard";
import { MenuPage } from "@/features/menu/pages/MenuPage";
import { CreateOrderPage } from "@/features/orders/pages/CreateOrderPage";
import { WaiterOrdersPage } from "@/features/orders/pages/WaiterOrdersPage";
import { TablesPage } from "@/features/tables/pages/TablesPage";

export const WAITER_DASHBOARD_PATH = "/waiter";

export const waiterChildRoutes: ReactElement[] = [
  <Route key="waiter-dashboard-index" index element={<WaiterDashboard />} />,
  <Route key="waiter-tables" path="tables" element={<TablesPage />} />,
  <Route key="waiter-create-order" path="create-order" element={<CreateOrderPage />} />,
  <Route key="waiter-orders" path="orders" element={<WaiterOrdersPage mode="active" />} />,
  <Route
    key="waiter-orders-history"
    path="orders/history"
    element={<WaiterOrdersPage mode="history" />}
  />,
  <Route key="waiter-menu" path="menu" element={<MenuPage />} />,
];

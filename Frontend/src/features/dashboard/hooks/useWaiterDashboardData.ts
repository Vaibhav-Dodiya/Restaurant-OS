import { useMemo } from "react";

import { useAuth } from "@/context/AuthContext";
import { useOrdersQuery } from "@/features/orders/hooks/useOrders";
import { useTablesQuery } from "@/features/tables/hooks/useTables";

// Dashboard aggregates are computed client-side from the existing list
// endpoints, scoped to the logged-in waiter's own orders (no backend
// reporting endpoint, and no waiter/table assignment field exists).
//
// Note: the backend's kitchen module (`KITCHEN_ROLES` in
// kitchen.constants.ts) only allows ADMIN/MANAGER/CHEF to read kitchen
// tickets at all (a WAITER token gets a 403 from GET /kitchen/tickets, even
// just to view) - so "kitchen progress" here is read from the waiter's own
// orders' status field instead, which the backend does allow this role to
// read, rather than calling an endpoint this role can never succeed against.
const DASHBOARD_PAGE = { page: 1, limit: 100 } as const;

// "My assigned tables" = tables currently holding one of my own
// non-terminal orders (no ownerId/waiterId field exists on DiningTable).
const ACTIVE_STATUSES = new Set(["PENDING", "ACCEPTED", "PREPARING", "READY", "SERVED"]);

export const useWaiterDashboardData = () => {
  const { employee } = useAuth();
  const employeeId = employee?.id;

  const ordersQuery = useOrdersQuery({ ...DASHBOARD_PAGE, employeeId });
  const tablesQuery = useTablesQuery(DASHBOARD_PAGE);

  const isLoading = ordersQuery.isLoading || tablesQuery.isLoading;
  const isError = ordersQuery.isError || tablesQuery.isError;

  const orders = ordersQuery.data?.data ?? [];
  const tables = tablesQuery.data?.data ?? [];

  const data = useMemo(() => {
    const myActiveOrders = orders.filter((order) => ACTIVE_STATUSES.has(order.status));
    const myActiveTableIds = new Set(
      myActiveOrders.map((order) => order.tableId).filter((id): id is string => Boolean(id))
    );

    const assignedTables = tables.filter((table) => myActiveTableIds.has(table.id));

    const kitchenUpdates = [...myActiveOrders].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    return {
      summary: {
        myActiveOrders: myActiveOrders.length,
        newOrders: orders.filter((order) => order.status === "PENDING").length,
        preparingOrders: orders.filter((order) => order.status === "PREPARING").length,
        readyOrders: orders.filter((order) => order.status === "READY").length,
        myAssignedTables: assignedTables.length,
        availableTables: tables.filter((table) => table.status === "AVAILABLE").length,
      },
      myActiveOrdersList: [...myActiveOrders].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
      assignedTables,
      kitchenUpdates,
    };
  }, [orders, tables]);

  return {
    ...data,
    isLoading,
    isError,
    refetch: () => {
      void ordersQuery.refetch();
      void tablesQuery.refetch();
    },
  };
};

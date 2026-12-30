import { useMemo } from "react";

import { useInvoicesQuery } from "@/features/billing/hooks/useBilling";
import type { Invoice } from "@/features/billing/types/billing.types";
import { useKitchenTicketsQuery } from "@/features/kitchen/hooks/useKitchen";
import { useOrdersQuery } from "@/features/orders/hooks/useOrders";
import type { Order } from "@/features/orders/types/order.types";
import { useStaffQuery } from "@/features/staff/hooks/useStaff";
import { useTablesQuery } from "@/features/tables/hooks/useTables";

// Dashboard aggregates are computed client-side from the existing list
// endpoints (no reporting/summary endpoint exists on the backend). All
// queries are capped at the API's max page size (100), which is a
// reasonable window for a single-restaurant deployment.
const DASHBOARD_PAGE = { page: 1, limit: 100 } as const;

const ACTIVE_STATUSES = new Set(["PENDING", "ACCEPTED", "PREPARING", "READY", "SERVED"]);
const COMPLETED_STATUSES = new Set(["COMPLETED", "PAID"]);

// A kitchen ticket still PENDING/PREPARING past this age is flagged "Delayed".
// The backend has no concept of a delay threshold, so this is a documented
// frontend-only assumption.
const DELAYED_THRESHOLD_MS = 15 * 60 * 1000;

const isSameDay = (iso: string, reference: Date): boolean => {
  const date = new Date(iso);
  return (
    date.getFullYear() === reference.getFullYear() &&
    date.getMonth() === reference.getMonth() &&
    date.getDate() === reference.getDate()
  );
};

const sumInvoiceTotals = (invoices: Invoice[]): number =>
  invoices
    .filter((invoice) => invoice.status === "PAID")
    .reduce((total, invoice) => total + Number(invoice.totalAmount), 0);

export const useManagerDashboardData = () => {
  const now = useMemo(() => new Date(), []);
  const todayStart = useMemo(() => {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    return date;
  }, [now]);
  const weekStart = useMemo(() => {
    const date = new Date(now);
    date.setDate(date.getDate() - 7);
    return date;
  }, [now]);

  const ordersQuery = useOrdersQuery(DASHBOARD_PAGE);
  const tablesQuery = useTablesQuery(DASHBOARD_PAGE);
  const kitchenQuery = useKitchenTicketsQuery();
  const staffQuery = useStaffQuery(DASHBOARD_PAGE);
  const todayInvoicesQuery = useInvoicesQuery({
    ...DASHBOARD_PAGE,
    from: todayStart.toISOString(),
    to: now.toISOString(),
  });
  const weekInvoicesQuery = useInvoicesQuery({
    ...DASHBOARD_PAGE,
    from: weekStart.toISOString(),
    to: now.toISOString(),
  });

  // Orders/tables/kitchen/staff are the "core" data the dashboard can't
  // render without. Billing is kept separate: a billing outage (e.g. the
  // pre-existing `/billing` 500 seen in this environment) shouldn't blank
  // the whole dashboard — only the Revenue Overview card degrades.
  const isLoading =
    ordersQuery.isLoading || tablesQuery.isLoading || kitchenQuery.isLoading || staffQuery.isLoading;

  const isError =
    ordersQuery.isError || tablesQuery.isError || kitchenQuery.isError || staffQuery.isError;

  const isRevenueLoading = todayInvoicesQuery.isLoading || weekInvoicesQuery.isLoading;
  const isRevenueError = todayInvoicesQuery.isError || weekInvoicesQuery.isError;

  const orders = ordersQuery.data?.data ?? [];
  const tables = tablesQuery.data?.data ?? [];
  const tickets = kitchenQuery.data?.data ?? [];
  const staff = staffQuery.data?.data ?? [];
  const todayInvoices = todayInvoicesQuery.data?.invoices ?? [];
  const weekInvoices = weekInvoicesQuery.data?.invoices ?? [];

  const data = useMemo(() => {
    const todaysOrders = orders.filter((order: Order) => isSameDay(order.createdAt, now));

    const recentOrders = [...orders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 8);

    const recentTransactions = [...weekInvoices]
      .filter((invoice) => Number(invoice.amountPaid) > 0)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5);

    const activeStaff = staff.filter((member) => member.isActive);

    return {
      summary: {
        totalOrdersToday: todaysOrders.length,
        activeOrders: todaysOrders.filter((order) => ACTIVE_STATUSES.has(order.status)).length,
        completedOrders: todaysOrders.filter((order) => COMPLETED_STATUSES.has(order.status))
          .length,
        availableTables: tables.filter((table) => table.status === "AVAILABLE").length,
        occupiedTables: tables.filter((table) => table.status === "OCCUPIED").length,
        todaysRevenue: isRevenueError ? null : sumInvoiceTotals(todayInvoices),
      },
      tableOverview: {
        total: tables.length,
        available: tables.filter((table) => table.status === "AVAILABLE").length,
        occupied: tables.filter((table) => table.status === "OCCUPIED").length,
        reserved: tables.filter((table) => table.status === "RESERVED").length,
      },
      kitchenOverview: {
        pending: tickets.filter((ticket) => ticket.status === "PENDING").length,
        preparing: tickets.filter((ticket) => ticket.status === "PREPARING").length,
        ready: tickets.filter((ticket) => ticket.status === "READY").length,
        delayed: tickets.filter(
          (ticket) =>
            ticket.status !== "READY" &&
            now.getTime() - new Date(ticket.createdAt).getTime() > DELAYED_THRESHOLD_MS
        ).length,
      },
      staffOverview: {
        total: staffQuery.data?.meta.total ?? staff.length,
        active: activeStaff.length,
        staffList: staff.slice(0, 5),
      },
      revenueOverview: {
        today: sumInvoiceTotals(todayInvoices),
        weekly: sumInvoiceTotals(weekInvoices),
        recentTransactions,
        isLoading: isRevenueLoading,
        isError: isRevenueError,
      },
      recentOrders,
    };
  }, [
    orders,
    tables,
    tickets,
    staff,
    todayInvoices,
    weekInvoices,
    now,
    staffQuery.data?.meta.total,
    isRevenueError,
    isRevenueLoading,
  ]);

  return {
    ...data,
    isLoading,
    isError,
    refetch: () => {
      void ordersQuery.refetch();
      void tablesQuery.refetch();
      void kitchenQuery.refetch();
      void staffQuery.refetch();
    },
    refetchRevenue: () => {
      void todayInvoicesQuery.refetch();
      void weekInvoicesQuery.refetch();
    },
  };
};

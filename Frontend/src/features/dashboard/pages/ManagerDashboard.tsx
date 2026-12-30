import { CheckCircle2, ClipboardList, IndianRupee, ListChecks, Table2, Users } from "lucide-react";

import { Skeleton } from "@/components/feedback/Skeleton";
import { ErrorState } from "@/components/feedback/ErrorState";
import { useAuth } from "@/context/AuthContext";
import { formatCurrency } from "@/lib/currency";

import { KitchenStatusOverview } from "../components/KitchenStatusOverview";
import { LiveRecentOrders } from "../components/LiveRecentOrders";
import { LiveTableOverview } from "../components/LiveTableOverview";
import { MetricCard } from "../components/MetricCard";
import { RevenueOverviewCard } from "../components/RevenueOverviewCard";
import { StaffOverviewCard } from "../components/StaffOverviewCard";
import { WelcomeSection } from "../components/WelcomeSection";
import { useManagerDashboardData } from "../hooks/useManagerDashboardData";
import type { DashboardMetric } from "../types/dashboard.types";

export const ManagerDashboard = () => {
  const { employee } = useAuth();
  const {
    summary,
    tableOverview,
    kitchenOverview,
    staffOverview,
    revenueOverview,
    recentOrders,
    isLoading,
    isError,
    refetch,
    refetchRevenue,
  } = useManagerDashboardData();

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-20 w-full" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-28 w-full" />
          ))}
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const metrics: DashboardMetric[] = [
    { id: "total-orders", label: "Total Orders Today", value: String(summary.totalOrdersToday), icon: ClipboardList },
    { id: "active-orders", label: "Active Orders", value: String(summary.activeOrders), icon: ListChecks },
    { id: "completed-orders", label: "Completed Orders", value: String(summary.completedOrders), icon: CheckCircle2 },
    { id: "available-tables", label: "Available Tables", value: String(summary.availableTables), icon: Table2 },
    { id: "occupied-tables", label: "Occupied Tables", value: String(summary.occupiedTables), icon: Users },
    {
      id: "todays-revenue",
      label: "Today's Revenue",
      value: summary.todaysRevenue === null ? "—" : formatCurrency(summary.todaysRevenue),
      icon: IndianRupee,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <WelcomeSection ownerName={employee?.name ?? "Manager"} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <LiveRecentOrders orders={recentOrders} viewAllHref="/manager/orders" />
        </div>
        <LiveTableOverview {...tableOverview} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <KitchenStatusOverview {...kitchenOverview} viewAllHref="/manager/kitchen" />
        <StaffOverviewCard {...staffOverview} viewAllHref="/manager/staff" />
      </div>

      <RevenueOverviewCard {...revenueOverview} onRetry={refetchRevenue} />
    </div>
  );
};

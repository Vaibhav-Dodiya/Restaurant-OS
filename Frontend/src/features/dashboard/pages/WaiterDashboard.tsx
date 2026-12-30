import { Armchair, CheckCircle2, ClipboardList, Flame, Inbox, Table2 } from "lucide-react";

import { Skeleton } from "@/components/feedback/Skeleton";
import { ErrorState } from "@/components/feedback/ErrorState";
import { useAuth } from "@/context/AuthContext";

import { KitchenUpdatesPanel } from "../components/KitchenUpdatesPanel";
import { LiveRecentOrders } from "../components/LiveRecentOrders";
import { MetricCard } from "../components/MetricCard";
import { MyAssignedTablesGrid } from "../components/MyAssignedTablesGrid";
import { WelcomeSection } from "../components/WelcomeSection";
import { useWaiterDashboardData } from "../hooks/useWaiterDashboardData";
import type { DashboardMetric } from "../types/dashboard.types";

export const WaiterDashboard = () => {
  const { employee } = useAuth();
  const {
    summary,
    myActiveOrdersList,
    assignedTables,
    kitchenUpdates,
    isLoading,
    isError,
    refetch,
  } = useWaiterDashboardData();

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
    {
      id: "my-active-orders",
      label: "My Active Orders",
      value: String(summary.myActiveOrders),
      icon: ClipboardList,
    },
    { id: "new-orders", label: "New Orders", value: String(summary.newOrders), icon: Inbox },
    {
      id: "preparing-orders",
      label: "Preparing Orders",
      value: String(summary.preparingOrders),
      icon: Flame,
    },
    {
      id: "ready-orders",
      label: "Ready Orders",
      value: String(summary.readyOrders),
      icon: CheckCircle2,
    },
    {
      id: "my-assigned-tables",
      label: "My Assigned Tables",
      value: String(summary.myAssignedTables),
      icon: Table2,
    },
    {
      id: "available-tables",
      label: "Available Tables",
      value: String(summary.availableTables),
      icon: Armchair,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <WelcomeSection ownerName={employee?.name ?? "there"} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <LiveRecentOrders
            orders={myActiveOrdersList}
            viewAllHref="/waiter/orders"
            title="My Active Orders"
            description="Orders you're currently serving."
            emptyTitle="No active orders"
            emptyDescription="Orders you create will show up here until they're completed."
          />
        </div>
        <MyAssignedTablesGrid tables={assignedTables} viewAllHref="/waiter/tables" />
      </div>

      <KitchenUpdatesPanel orders={kitchenUpdates} />
    </div>
  );
};

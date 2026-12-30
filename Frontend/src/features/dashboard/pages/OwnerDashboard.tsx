import { useAuth } from "@/context/AuthContext";

import { MetricCard } from "../components/MetricCard";
import { OrderOverview } from "../components/OrderOverview";
import { RecentActivity } from "../components/RecentActivity";
import { RecentOrders } from "../components/RecentOrders";
import { RevenueChart } from "../components/RevenueChart";
import { TableOverview } from "../components/TableOverview";
import { WelcomeSection } from "../components/WelcomeSection";
import { MOCK_DASHBOARD_METRICS } from "../data/mockDashboardData";

export const OwnerDashboard = () => {
  const { employee } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <WelcomeSection ownerName={employee?.name ?? "Owner"} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {MOCK_DASHBOARD_METRICS.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <TableOverview />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentOrders />
        </div>
        <OrderOverview />
      </div>

      <RecentActivity />
    </div>
  );
};

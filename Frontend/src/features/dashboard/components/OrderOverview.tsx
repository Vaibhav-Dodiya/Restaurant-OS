import { Card } from "@/components/ui/Card";

import { MOCK_ORDER_STATUS_BREAKDOWN } from "../data/mockDashboardData";
import type { OrderStatus } from "../types/dashboard.types";

const STATUS_META: Record<OrderStatus, { label: string; barClass: string; dotClass: string }> = {
  NEW: { label: "New", barClass: "bg-sky-500", dotClass: "bg-sky-500" },
  PREPARING: { label: "Preparing", barClass: "bg-amber-500", dotClass: "bg-amber-500" },
  READY: { label: "Ready", barClass: "bg-primary", dotClass: "bg-primary" },
  SERVED: { label: "Served", barClass: "bg-indigo-500", dotClass: "bg-indigo-500" },
  COMPLETED: { label: "Completed", barClass: "bg-emerald-500", dotClass: "bg-emerald-500" },
  CANCELLED: { label: "Cancelled", barClass: "bg-red-500", dotClass: "bg-red-500" },
};

export const OrderOverview = () => {
  const total = MOCK_ORDER_STATUS_BREAKDOWN.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className="p-5">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-text">Order Overview</h3>
        <p className="text-sm text-text-secondary">Order distribution by status today.</p>
      </div>

      <div className="flex flex-col gap-3.5">
        {MOCK_ORDER_STATUS_BREAKDOWN.map(({ status, count }) => {
          const meta = STATUS_META[status];
          const percent = total === 0 ? 0 : Math.round((count / total) * 100);

          return (
            <div key={status}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-text">
                  <span className={`h-2 w-2 rounded-full ${meta.dotClass}`} />
                  {meta.label}
                </span>
                <span className="font-medium text-text">{count}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-soft-green">
                <div
                  className={`h-full rounded-full ${meta.barClass}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

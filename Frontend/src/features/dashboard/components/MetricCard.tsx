import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card } from "@/components/ui/Card";

import type { DashboardMetric } from "../types/dashboard.types";

export const MetricCard = ({ metric }: { metric: DashboardMetric }) => {
  const { label, value, icon: Icon, trend, changePercent, comparisonLabel } = metric;

  return (
    <Card className="flex flex-col gap-4 p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-text-secondary">{label}</p>
        <span className="flex h-10 w-10 items-center justify-center rounded-control bg-soft-green text-primary">
          <Icon size={18} />
        </span>
      </div>

      <div>
        <p className="text-2xl font-semibold text-text">{value}</p>

        {trend && changePercent !== undefined && (
          <p
            className={`mt-1.5 flex items-center gap-1 text-xs font-medium ${
              trend === "up"
                ? "text-emerald-600 dark:text-emerald-400"
                : trend === "down"
                  ? "text-red-500"
                  : "text-text-secondary"
            }`}
          >
            {trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {changePercent}%
            {comparisonLabel && <span className="text-text-secondary">{comparisonLabel}</span>}
          </p>
        )}
      </div>
    </Card>
  );
};

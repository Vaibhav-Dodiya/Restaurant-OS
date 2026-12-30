import { ArrowRight, Clock, Flame, Soup, Timer } from "lucide-react";
import { Link } from "react-router-dom";

import { Card } from "@/components/ui/Card";

type KitchenStatusOverviewProps = {
  pending: number;
  preparing: number;
  ready: number;
  delayed: number;
  viewAllHref: string;
};

export const KitchenStatusOverview = ({
  pending,
  preparing,
  ready,
  delayed,
  viewAllHref,
}: KitchenStatusOverviewProps) => {
  const stats = [
    { label: "Pending", value: pending, icon: Clock, tone: "text-sky-600 dark:text-sky-400" },
    { label: "Preparing", value: preparing, icon: Flame, tone: "text-amber-600 dark:text-amber-400" },
    { label: "Ready", value: ready, icon: Soup, tone: "text-emerald-600 dark:text-emerald-400" },
    { label: "Delayed", value: delayed, icon: Timer, tone: "text-red-600 dark:text-red-400" },
  ];

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-text">Kitchen Overview</h3>
          <p className="text-sm text-text-secondary">Live ticket status across the kitchen.</p>
        </div>
        <Link
          to={viewAllHref}
          className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover"
        >
          View All
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-control border border-border p-3">
            <span className={`flex h-8 w-8 items-center justify-center rounded-control bg-soft-green ${stat.tone}`}>
              <stat.icon size={16} />
            </span>
            <p className="mt-2 text-lg font-semibold text-text">{stat.value}</p>
            <p className="text-xs text-text-secondary">{stat.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

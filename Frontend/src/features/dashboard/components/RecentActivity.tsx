import {
  AlertCircle,
  Bell,
  CheckCircle2,
  CreditCard,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/feedback/EmptyState";

import { MOCK_ACTIVITY_FEED } from "../data/mockDashboardData";
import type { ActivityType } from "../types/dashboard.types";

const ACTIVITY_META: Record<ActivityType, { icon: LucideIcon; className: string }> = {
  new_order: { icon: ShoppingBag, className: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400" },
  order_delay: {
    icon: AlertCircle,
    className: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  },
  payment_due: {
    icon: CreditCard,
    className: "bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400",
  },
  payment_completed: {
    icon: CheckCircle2,
    className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  },
  system: { icon: Bell, className: "bg-soft-green text-text-secondary" },
};

export const RecentActivity = () => {
  return (
    <Card className="p-5">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-text">Recent Activity</h3>
        <p className="text-sm text-text-secondary">Alerts and events from across your restaurant.</p>
      </div>

      {MOCK_ACTIVITY_FEED.length === 0 ? (
        <EmptyState title="No recent activity" description="New events will appear here." />
      ) : (
        <ul className="flex flex-col gap-4">
          {MOCK_ACTIVITY_FEED.map((activity) => {
            const meta = ACTIVITY_META[activity.type];

            return (
              <li key={activity.id} className="flex items-start gap-3">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${meta.className}`}>
                  <meta.icon size={15} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-text">{activity.message}</p>
                  <p className="mt-0.5 text-xs text-text-secondary">{activity.time}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
};

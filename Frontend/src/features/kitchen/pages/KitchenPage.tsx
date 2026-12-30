import { useAuth } from "@/context/AuthContext";
import { ErrorState } from "@/components/feedback/ErrorState";
import { Skeleton } from "@/components/feedback/Skeleton";
import { EmptyState } from "@/components/feedback/EmptyState";
import { hasPermission } from "@/features/auth/permissions/permissions";

import { KitchenTicketCard } from "../components/KitchenTicketCard";
import { useKitchenTicketsQuery } from "../hooks/useKitchen";
import type { KitchenTicketStatus } from "../types/kitchen.types";

const COLUMNS: { status: KitchenTicketStatus; title: string }[] = [
  { status: "PENDING", title: "Pending" },
  { status: "PREPARING", title: "Preparing" },
  { status: "READY", title: "Ready" },
];

export const KitchenPage = () => {
  const { employee } = useAuth();
  const canAdvance = hasPermission(employee?.role.name, "orders.markReady");

  const query = useKitchenTicketsQuery();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-text sm:text-2xl">Kitchen Display</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Live tickets from the floor, grouped by preparation status.
        </p>
      </div>

      {query.isError && <ErrorState onRetry={() => void query.refetch()} />}

      {query.isLoading && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {COLUMNS.map((column) => (
            <div key={column.status} className="flex flex-col gap-3">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-28 w-full" />
            </div>
          ))}
        </div>
      )}

      {query.data && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {COLUMNS.map((column) => {
            const tickets = query.data.data.filter((ticket) => ticket.status === column.status);

            return (
              <div key={column.status} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-text">{column.title}</h3>
                  <span className="rounded-full bg-soft-green px-2 py-0.5 text-xs font-medium text-text-secondary">
                    {tickets.length}
                  </span>
                </div>

                {tickets.length === 0 ? (
                  <div className="rounded-card border border-dashed border-border py-6">
                    <EmptyState title="No tickets" description={`Nothing ${column.title.toLowerCase()} right now.`} />
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {tickets.map((ticket) => (
                      <KitchenTicketCard key={ticket.id} ticket={ticket} canAdvance={canAdvance} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

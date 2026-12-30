import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { Skeleton } from "@/components/feedback/Skeleton";
import { InvoiceStatusBadge } from "@/features/billing/components/InvoiceStatusBadge";
import type { Invoice } from "@/features/billing/types/billing.types";
import { formatCurrency, formatDateTime } from "@/lib/currency";

type RevenueOverviewCardProps = {
  today: number;
  weekly: number;
  recentTransactions: Invoice[];
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
};

export const RevenueOverviewCard = ({
  today,
  weekly,
  recentTransactions,
  isLoading,
  isError,
  onRetry,
}: RevenueOverviewCardProps) => {
  if (isError) {
    return (
      <Card className="p-5">
        <h3 className="text-base font-semibold text-text">Revenue Overview</h3>
        <p className="text-sm text-text-secondary">Paid invoices across recent activity.</p>
        <ErrorState
          title="Billing data is unavailable"
          description="The billing service couldn't be reached. Other dashboard data is unaffected."
          onRetry={onRetry}
        />
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="p-5">
        <h3 className="text-base font-semibold text-text">Revenue Overview</h3>
        <p className="text-sm text-text-secondary">Paid invoices across recent activity.</p>
        <div className="mt-4 flex flex-col gap-3">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-5">
    <h3 className="text-base font-semibold text-text">Revenue Overview</h3>
    <p className="text-sm text-text-secondary">Paid invoices across recent activity.</p>

    <div className="mt-4 grid grid-cols-2 gap-3">
      <div className="rounded-control border border-border p-3">
        <p className="text-xs text-text-secondary">Today&apos;s Revenue</p>
        <p className="mt-1 text-lg font-semibold text-text">{formatCurrency(today)}</p>
      </div>
      <div className="rounded-control border border-border p-3">
        <p className="text-xs text-text-secondary">Weekly Revenue</p>
        <p className="mt-1 text-lg font-semibold text-text">{formatCurrency(weekly)}</p>
      </div>
    </div>

    <div className="mt-4">
      <p className="mb-2 text-xs font-medium text-text-secondary">Recent transactions</p>
      {recentTransactions.length === 0 ? (
        <EmptyState title="No recent transactions" />
      ) : (
        <div className="rounded-card border border-border">
          {recentTransactions.map((invoice) => (
            <div
              key={invoice.id}
              className="flex items-center justify-between border-b border-border px-3 py-2.5 text-sm last:border-0"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-text">{invoice.invoiceNumber}</p>
                <p className="text-xs text-text-secondary">{formatDateTime(invoice.updatedAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-text">{formatCurrency(invoice.amountPaid)}</span>
                <InvoiceStatusBadge status={invoice.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </Card>
  );
};

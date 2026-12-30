import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/feedback/EmptyState";
import type { DiningTable, TableStatus } from "@/features/tables/types/table.types";

const STATUS_TONE: Record<TableStatus, "success" | "warning" | "info" | "neutral"> = {
  AVAILABLE: "success",
  OCCUPIED: "warning",
  RESERVED: "info",
  CLEANING: "neutral",
};

type MyAssignedTablesGridProps = {
  tables: DiningTable[];
  viewAllHref: string;
};

export const MyAssignedTablesGrid = ({ tables, viewAllHref }: MyAssignedTablesGridProps) => (
  <Card className="p-5">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="text-base font-semibold text-text">My Assigned Tables</h3>
        <p className="text-sm text-text-secondary">Tables with one of your active orders.</p>
      </div>
      <Link to={viewAllHref} className="text-sm font-medium text-primary hover:text-primary-hover">
        Manage tables
      </Link>
    </div>

    {tables.length === 0 ? (
      <EmptyState
        title="No assigned tables"
        description="Tables you're serving will show up here once you create an order."
      />
    ) : (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tables.map((table) => (
          <div key={table.id} className="rounded-card border border-border p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm font-semibold text-text">{table.tableNumber}</p>
              <Badge tone={STATUS_TONE[table.status]}>{table.status}</Badge>
            </div>
            <p className="mt-1 text-xs text-text-secondary">
              Seats {table.capacity}
              {table.floor ? ` · ${table.floor}` : ""}
            </p>
          </div>
        ))}
      </div>
    )}
  </Card>
);

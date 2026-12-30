import { Card } from "@/components/ui/Card";

import { MOCK_TABLE_OVERVIEW } from "../data/mockDashboardData";

const STAT_ITEMS = [
  { key: "available", label: "Available", dotClass: "bg-emerald-500" },
  { key: "occupied", label: "Occupied", dotClass: "bg-amber-500" },
  { key: "reserved", label: "Reserved", dotClass: "bg-sky-500" },
] as const;

export const TableOverview = () => {
  const { total, available, occupied, reserved } = MOCK_TABLE_OVERVIEW;
  const values = { available, occupied, reserved };

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-text">Table Overview</h3>
          <p className="text-sm text-text-secondary">Current seating status.</p>
        </div>
        <span className="text-2xl font-semibold text-text">{total}</span>
      </div>

      <div className="flex h-2 w-full overflow-hidden rounded-full bg-soft-green">
        <div
          className="h-full bg-amber-500"
          style={{ width: `${(occupied / total) * 100}%` }}
        />
        <div
          className="h-full bg-sky-500"
          style={{ width: `${(reserved / total) * 100}%` }}
        />
        <div
          className="h-full bg-emerald-500"
          style={{ width: `${(available / total) * 100}%` }}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {STAT_ITEMS.map((item) => (
          <div key={item.key}>
            <p className="flex items-center gap-1.5 text-xs text-text-secondary">
              <span className={`h-1.5 w-1.5 rounded-full ${item.dotClass}`} />
              {item.label}
            </p>
            <p className="mt-1 text-lg font-semibold text-text">{values[item.key]}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

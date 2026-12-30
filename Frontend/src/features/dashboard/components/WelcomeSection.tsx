import { CalendarDays } from "lucide-react";
import { useState } from "react";

const DATE_RANGE_OPTIONS = ["Today", "This Week", "This Month"] as const;

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const formattedToday = new Date().toLocaleDateString(undefined, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export const WelcomeSection = ({ ownerName }: { ownerName: string }) => {
  const [range, setRange] = useState<(typeof DATE_RANGE_OPTIONS)[number]>("Today");

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-xl font-semibold text-text sm:text-2xl">
          {getGreeting()}, {ownerName}
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Here&apos;s what&apos;s happening at your restaurant today.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 rounded-control border border-border bg-surface px-3 py-2 text-sm text-text-secondary">
          <CalendarDays size={15} />
          {formattedToday}
        </span>

        <select
          value={range}
          onChange={(event) => setRange(event.target.value as (typeof DATE_RANGE_OPTIONS)[number])}
          className="rounded-control border border-border bg-surface px-3 py-2 text-sm font-medium text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {DATE_RANGE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/feedback/EmptyState";
import type { StaffMember } from "@/features/staff/types/staff.types";

type StaffOverviewCardProps = {
  total: number;
  active: number;
  staffList: StaffMember[];
  viewAllHref: string;
};

export const StaffOverviewCard = ({ total, active, staffList, viewAllHref }: StaffOverviewCardProps) => (
  <Card className="p-5">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="text-base font-semibold text-text">Staff Overview</h3>
        <p className="text-sm text-text-secondary">
          {active} active of {total} total staff.
        </p>
      </div>
      <Link
        to={viewAllHref}
        className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover"
      >
        View All
        <ArrowRight size={14} />
      </Link>
    </div>

    {staffList.length === 0 ? (
      <EmptyState title="No staff found" />
    ) : (
      <div className="flex flex-col gap-2.5">
        {staffList.map((member) => (
          <div key={member.id} className="flex items-center justify-between rounded-control border border-border px-3 py-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-text">{member.name}</p>
              <p className="truncate text-xs text-text-secondary">{member.role.name}</p>
            </div>
            <Badge tone={member.isActive ? "success" : "danger"}>
              {member.isActive ? "Active" : "Inactive"}
            </Badge>
          </div>
        ))}
      </div>
    )}
  </Card>
);

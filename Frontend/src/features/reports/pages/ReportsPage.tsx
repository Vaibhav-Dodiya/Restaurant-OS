import { BarChart3 } from "lucide-react";

import { ComingSoonPage } from "@/components/common/ComingSoonPage";

export const ReportsPage = () => (
  <ComingSoonPage
    title="Reports"
    description="Analyze sales, performance and operational trends."
    icon={BarChart3}
    permissions={[
      { action: "reports.view", label: "View reports" },
      { action: "reports.export", label: "Export reports" },
    ]}
  />
);

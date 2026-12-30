import { Settings } from "lucide-react";

import { ComingSoonPage } from "@/components/common/ComingSoonPage";

export const SettingsPage = () => (
  <ComingSoonPage
    title="Organization Settings"
    description="Configure restaurant details, branding and system preferences."
    icon={Settings}
    permissions={[{ action: "settings.organization", label: "Manage organization settings" }]}
  />
);

import type { LucideIcon } from "lucide-react";
import { CheckCircle2, Construction } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { hasPermission, type PermissionAction } from "@/features/auth/permissions/permissions";

import { Card } from "../ui/Card";

type ComingSoonPageProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  permissions: { action: PermissionAction; label: string }[];
};

export const ComingSoonPage = ({ title, description, icon: Icon, permissions }: ComingSoonPageProps) => {
  const { employee } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-text sm:text-2xl">{title}</h2>
        <p className="mt-1 text-sm text-text-secondary">{description}</p>
      </div>

      <Card className="flex flex-col items-center gap-3 px-6 py-14 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-soft-green text-primary">
          <Icon size={22} />
        </span>
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-text">
            <Construction size={14} />
            This module is coming soon
          </p>
          <p className="mt-1 max-w-sm text-sm text-text-secondary">
            Full functionality for this area will be built once backend APIs are available.
          </p>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="text-sm font-semibold text-text">Your access in this module</h3>
        <p className="mt-0.5 text-sm text-text-secondary">
          Based on the Owner role permission matrix.
        </p>

        <ul className="mt-4 flex flex-col gap-2.5">
          {permissions.map((permission) => (
            <li key={permission.action} className="flex items-center justify-between text-sm">
              <span className="text-text">{permission.label}</span>
              <span
                className={`flex items-center gap-1 font-medium ${
                  hasPermission(employee?.role.name, permission.action)
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-text-secondary"
                }`}
              >
                <CheckCircle2 size={14} />
                {hasPermission(employee?.role.name, permission.action) ? "Full access" : "No access"}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

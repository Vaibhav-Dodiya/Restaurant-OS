import { ChevronsLeft, ChevronsRight, UtensilsCrossed, X } from "lucide-react";
import { NavLink } from "react-router-dom";

import { OWNER_NAV_SECTIONS, type NavSection } from "./navigation";

type AppSidebarProps = {
  sections?: NavSection[];
  basePath?: string;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

const SidebarContent = ({
  sections,
  basePath,
  collapsed,
  onNavigate,
}: {
  sections: NavSection[];
  basePath: string;
  collapsed: boolean;
  onNavigate?: () => void;
}) => (
  <nav className="flex-1 overflow-y-auto px-3 py-4">
    {sections.map((section) => (
      <div key={section.label} className="mb-5">
        {!collapsed && (
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary/80">
            {section.label}
          </p>
        )}
        <ul className="flex flex-col gap-1">
          {section.items.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === basePath}
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-colors ${
                    collapsed ? "justify-center" : ""
                  } ${
                    isActive
                      ? "bg-primary text-white"
                      : "text-text-secondary hover:bg-soft-green hover:text-text"
                  }`
                }
              >
                <item.icon size={18} className="shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
);

export const AppSidebar = ({
  sections = OWNER_NAV_SECTIONS,
  basePath = "/dashboard",
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onCloseMobile,
}: AppSidebarProps) => {
  return (
    <>
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-surface transition-[width] duration-200 lg:flex ${
          collapsed ? "w-[76px]" : "w-64"
        }`}
      >
        <div
          className={`flex h-16 items-center border-b border-border px-4 ${
            collapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!collapsed && (
            <div className="flex items-center gap-2 text-text">
              <span className="flex h-9 w-9 items-center justify-center rounded-control bg-primary text-white">
                <UtensilsCrossed size={18} />
              </span>
              <span className="text-base font-semibold">Restaurant OS</span>
            </div>
          )}
          {collapsed && (
            <span className="flex h-9 w-9 items-center justify-center rounded-control bg-primary text-white">
              <UtensilsCrossed size={18} />
            </span>
          )}
        </div>

        <SidebarContent sections={sections} basePath={basePath} collapsed={collapsed} />

        <div className="border-t border-border p-3">
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`flex w-full items-center gap-2 rounded-control px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-soft-green hover:text-text ${
              collapsed ? "justify-center" : ""
            }`}
          >
            {collapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onCloseMobile}
            className="absolute inset-0 bg-black/40"
          />
          <div className="relative flex h-full w-72 flex-col bg-surface shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <div className="flex items-center gap-2 text-text">
                <span className="flex h-9 w-9 items-center justify-center rounded-control bg-primary text-white">
                  <UtensilsCrossed size={18} />
                </span>
                <span className="text-base font-semibold">Restaurant OS</span>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation"
                className="flex h-9 w-9 items-center justify-center rounded-control text-text-secondary hover:bg-soft-green hover:text-text"
              >
                <X size={18} />
              </button>
            </div>
            <SidebarContent
              sections={sections}
              basePath={basePath}
              collapsed={false}
              onNavigate={onCloseMobile}
            />
          </div>
        </div>
      )}
    </>
  );
};

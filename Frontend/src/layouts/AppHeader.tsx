import { Bell, ChevronDown, LogOut, Menu, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/context/AuthContext";

import { MOCK_HEADER_NOTIFICATIONS } from "./headerNotifications";
import { OWNER_NAV_SECTIONS, type NavSection } from "./navigation";

const RESTAURANT_NAME = "The Green Bowl Bistro";

const useOutsideClick = (onOutside: () => void) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onOutside();
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onOutside]);

  return ref;
};

const getActivePage = (sections: NavSection[], basePath: string, pathname: string) => {
  for (const section of sections) {
    for (const item of section.items) {
      const matches = item.path === basePath ? pathname === item.path : pathname.startsWith(item.path);

      if (matches) {
        return { section: section.label, page: item.label };
      }
    }
  }

  return { section: "Overview", page: "Dashboard" };
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

type AppHeaderProps = {
  sections?: NavSection[];
  basePath?: string;
  onOpenMobileNav: () => void;
};

export const AppHeader = ({
  sections = OWNER_NAV_SECTIONS,
  basePath = "/dashboard",
  onOpenMobileNav,
}: AppHeaderProps) => {
  const { employee, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { section, page } = getActivePage(sections, basePath, location.pathname);

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notificationsRef = useOutsideClick(() => setNotificationsOpen(false));
  const profileRef = useOutsideClick(() => setProfileOpen(false));

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-surface px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-text-secondary hover:bg-soft-green hover:text-text lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <p className="truncate text-xs text-text-secondary">
            {section} / <span className="text-text">{page}</span>
          </p>
          <h1 className="truncate text-lg font-semibold text-text">{page}</h1>
        </div>
      </div>

      <div className="hidden min-w-0 flex-1 items-center justify-center px-4 md:flex">
        <div className="relative w-full max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="search"
            placeholder="Search orders, tables, menu items..."
            className="w-full rounded-control border border-border bg-background py-2 pl-9 pr-3 text-sm text-text placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className="hidden text-right text-sm font-medium text-text sm:block">
          {RESTAURANT_NAME}
        </span>

        <div className="relative" ref={notificationsRef}>
          <button
            type="button"
            onClick={() => setNotificationsOpen((open) => !open)}
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-text-secondary transition-colors hover:text-text"
          >
            <Bell size={18} />
            {MOCK_HEADER_NOTIFICATIONS.length > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-card border border-border bg-surface p-2 shadow-lg">
              <p className="px-2 py-1.5 text-sm font-semibold text-text">Notifications</p>
              <div className="flex flex-col">
                {MOCK_HEADER_NOTIFICATIONS.map((notification) => (
                  <div
                    key={notification.id}
                    className="rounded-control px-2 py-2 text-left transition-colors hover:bg-soft-green"
                  >
                    <p className="text-sm font-medium text-text">{notification.title}</p>
                    <p className="text-xs text-text-secondary">{notification.description}</p>
                    <p className="mt-0.5 text-[11px] text-text-secondary/80">{notification.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <ThemeToggle />

        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((open) => !open)}
            className="flex items-center gap-2 rounded-control border border-border bg-surface py-1.5 pl-1.5 pr-2.5 text-sm font-medium text-text transition-colors hover:bg-soft-green"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
              {employee?.name ? getInitials(employee.name) : "?"}
            </span>
            <span className="hidden max-w-[120px] truncate sm:block">
              {employee?.name ?? "Owner"}
            </span>
            <ChevronDown size={14} className="text-text-secondary" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-card border border-border bg-surface p-1.5 shadow-lg">
              <div className="px-2.5 py-2">
                <p className="truncate text-sm font-medium text-text">{employee?.name}</p>
                <p className="truncate text-xs text-text-secondary">{employee?.email}</p>
              </div>
              <div className="my-1 h-px bg-border" />
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="flex w-full items-center gap-2 rounded-control px-2.5 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

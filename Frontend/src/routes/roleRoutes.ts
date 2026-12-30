const ROLE_LANDING_ROUTES: Record<string, string> = {
  ADMIN: "/dashboard",
  MANAGER: "/manager",
  CASHIER: "/billing",
  WAITER: "/waiter",
  CHEF: "/kitchen",
};

export const getLandingPathForRole = (roleName: string): string =>
  ROLE_LANDING_ROUTES[roleName] ?? "/login";

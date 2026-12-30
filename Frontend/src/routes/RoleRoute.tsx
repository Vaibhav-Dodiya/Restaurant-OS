import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

import { getLandingPathForRole } from "./roleRoutes";

type RoleRouteProps = {
  allowedRoles: string[];
};

export const RoleRoute = ({ allowedRoles }: RoleRouteProps) => {
  const { employee } = useAuth();

  if (!employee || !allowedRoles.includes(employee.role.name)) {
    return <Navigate to={getLandingPathForRole(employee?.role.name ?? "")} replace />;
  }

  return <Outlet />;
};

import { Navigate, Outlet } from "react-router-dom";

import { FullScreenLoader } from "@/components/FullScreenLoader";
import { useAuth } from "@/context/AuthContext";

import { getLandingPathForRole } from "./roleRoutes";

export const PublicOnlyRoute = () => {
  const { status, employee } = useAuth();

  if (status === "loading") {
    return <FullScreenLoader />;
  }

  if (status === "authenticated" && employee) {
    return <Navigate to={getLandingPathForRole(employee.role.name)} replace />;
  }

  return <Outlet />;
};

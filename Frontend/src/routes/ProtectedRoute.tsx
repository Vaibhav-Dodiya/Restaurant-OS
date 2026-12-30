import { Navigate, Outlet, useLocation } from "react-router-dom";

import { FullScreenLoader } from "@/components/FullScreenLoader";
import { useAuth } from "@/context/AuthContext";

export const ProtectedRoute = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return <FullScreenLoader />;
  }

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

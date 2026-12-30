import { Navigate, Route, Routes } from "react-router-dom";

import { managerChildRoutes } from "@/app/router/managerRoutes";
import { ownerChildRoutes } from "@/app/router/ownerRoutes";
import { waiterChildRoutes } from "@/app/router/waiterRoutes";
import { PlaceholderDashboard } from "@/components/PlaceholderDashboard";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { ManagerLayout } from "@/layouts/ManagerLayout";
import { OwnerLayout } from "@/layouts/OwnerLayout";
import { WaiterLayout } from "@/layouts/WaiterLayout";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { PublicOnlyRoute } from "@/routes/PublicOnlyRoute";
import { RoleRoute } from "@/routes/RoleRoute";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route element={<PublicOnlyRoute />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<RoleRoute allowedRoles={["ADMIN"]} />}>
              <Route path="/dashboard" element={<OwnerLayout />}>
                {ownerChildRoutes}
              </Route>
            </Route>
            <Route element={<RoleRoute allowedRoles={["MANAGER"]} />}>
              <Route path="/manager" element={<ManagerLayout />}>
                {managerChildRoutes}
              </Route>
            </Route>
            <Route element={<RoleRoute allowedRoles={["WAITER"]} />}>
              <Route path="/waiter" element={<WaiterLayout />}>
                {waiterChildRoutes}
              </Route>
            </Route>
            <Route path="/billing" element={<PlaceholderDashboard title="Billing & POS" />} />
            <Route path="/kitchen" element={<PlaceholderDashboard title="Kitchen Display" />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

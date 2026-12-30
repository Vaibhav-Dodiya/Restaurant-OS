import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";

import { Button } from "./ui/Button";

export const PlaceholderDashboard = ({ title }: { title: string }) => {
  const { employee, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <div>
        <h1 className="text-2xl font-semibold text-text">{title}</h1>
        <p className="mt-2 text-text-secondary">
          Welcome back, {employee?.name}. This workspace is coming soon.
        </p>
      </div>

      <Button className="w-auto px-6" onClick={() => void handleLogout()}>
        <LogOut size={16} />
        Sign out
      </Button>
    </div>
  );
};

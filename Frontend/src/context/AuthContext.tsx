import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { authService } from "@/features/auth/services/authService";
import type { Employee, LoginCredentials } from "@/features/auth/types/auth.types";
import { setSessionExpiredHandler } from "@/lib/apiClient";
import { tokenStore } from "@/lib/tokenStore";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthContextValue = {
  status: AuthStatus;
  employee: Employee | null;
  login: (credentials: LoginCredentials) => Promise<Employee>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [employee, setEmployee] = useState<Employee | null>(null);
  const hasBootstrapped = useRef(false);

  const clearSession = useCallback(() => {
    tokenStore.set(null);
    setEmployee(null);
    setStatus("unauthenticated");
  }, []);

  useEffect(() => {
    setSessionExpiredHandler(clearSession);

    return () => setSessionExpiredHandler(null);
  }, [clearSession]);

  useEffect(() => {
    if (hasBootstrapped.current) {
      return;
    }

    hasBootstrapped.current = true;

    const bootstrap = async () => {
      try {
        const { accessToken } = await authService.refresh();
        tokenStore.set(accessToken);

        const currentEmployee = await authService.me();
        setEmployee(currentEmployee);
        setStatus("authenticated");
      } catch {
        clearSession();
      }
    };

    void bootstrap();
  }, [clearSession]);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const result = await authService.login(credentials);

    tokenStore.set(result.accessToken);
    setEmployee(result.employee);
    setStatus("authenticated");

    return result.employee;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({ status, employee, login, logout }),
    [status, employee, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};

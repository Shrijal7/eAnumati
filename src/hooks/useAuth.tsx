import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { AppRole, User } from "@/lib/mockData";
import { mockUsers } from "@/lib/mockData";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, role: AppRole) => void;
  register: (name: string, email: string, organization: string, role: AppRole) => void;
  logout: () => void;
  switchRole: (role: AppRole) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("eanumati_user");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
  }, []);

  const login = (email: string, role: AppRole) => {
    const found = mockUsers.find(u => u.email === email) || {
      id: crypto.randomUUID(),
      name: email.split("@")[0],
      email,
      organization: "Demo Org",
      role,
    };
    const u = { ...found, role };
    setUser(u);
    localStorage.setItem("eanumati_user", JSON.stringify(u));
  };

  const register = (name: string, email: string, organization: string, role: AppRole) => {
    const u: User = { id: crypto.randomUUID(), name, email, organization, role };
    setUser(u);
    localStorage.setItem("eanumati_user", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("eanumati_user");
  };

  const switchRole = (role: AppRole) => {
    if (user) {
      const u = { ...user, role };
      setUser(u);
      localStorage.setItem("eanumati_user", JSON.stringify(u));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

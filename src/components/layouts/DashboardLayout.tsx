import { type ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ProponentSidebar } from "./ProponentSidebar";
import { ScrutinySidebar } from "./ScrutinySidebar";
import { MomSidebar } from "./MomSidebar";
import { AdminSidebar } from "./AdminSidebar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { LogOut, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AppRole } from "@/lib/mockData";

const roleSidebars: Record<AppRole, React.ComponentType> = {
  proponent: ProponentSidebar,
  scrutiny: ScrutinySidebar,
  mom: MomSidebar,
  admin: AdminSidebar,
};

const roleLabels: Record<AppRole, string> = {
  proponent: "Project Proponent",
  scrutiny: "Scrutiny Team",
  mom: "MoM Team",
  admin: "Administrator",
};

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.role || "proponent";
  const SidebarComponent = roleSidebars[role];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <SidebarComponent />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header className="h-16 border-b border-border glass-card rounded-none border-x-0 border-t-0 flex items-center justify-between px-4 sticky top-0 z-40">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="text-foreground" />
              {title && <h1 className="text-lg font-semibold text-foreground hidden sm:block">{title}</h1>}
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
              </Button>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted">
                <span className="text-sm font-medium text-foreground">{user?.name}</span>
                <StatusBadge status={role === "admin" ? "approved" : role === "scrutiny" ? "under_scrutiny" : "submitted"} className="text-[10px]" />
              </div>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </header>
          {/* Main */}
          <main className="flex-1 p-4 md:p-8 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

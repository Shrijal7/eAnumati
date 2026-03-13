import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { StatsCard } from "@/components/shared/StatsCard";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockApplications, mockUsers, mockMeetings, mockLogs } from "@/lib/mockData";
import { useAuth } from "@/hooks/useAuth";
import { Users, FileText, Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout title="Admin Dashboard">
      <GradientHeader>
        <h1 className="text-2xl md:text-3xl font-bold">Administration Panel</h1>
        <p className="text-primary-foreground/70 mt-1">Welcome, {user?.name || "Admin"}</p>
      </GradientHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Users" value={mockUsers.length} icon={Users} trend="2 new this week" trendUp delay={0} />
        <StatsCard title="Applications" value={mockApplications.length} icon={FileText} delay={0.1} />
        <StatsCard title="Meetings" value={mockMeetings.length} icon={Calendar} delay={0.2} />
        <StatsCard title="Pending Actions" value={3} icon={Clock} delay={0.3} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
            <Button variant="ghost" size="sm" asChild><Link to="/admin/logs">View All <ArrowRight className="h-4 w-4 ml-1" /></Link></Button>
          </div>
          <div className="space-y-3">
            {mockLogs.slice(0, 5).map(log => (
              <div key={log.id} className="flex items-start gap-3 p-3 rounded-xl bg-muted/30">
                <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">{log.action}</p>
                  <p className="text-xs text-muted-foreground">{log.user} • {log.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="text-lg font-semibold text-foreground mb-4">Application Status Overview</h2>
          <div className="space-y-3">
            {["submitted", "under_scrutiny", "meeting_scheduled", "approved", "rejected"].map(status => {
              const count = mockApplications.filter(a => a.status === status).length;
              const pct = Math.round((count / mockApplications.length) * 100);
              return (
                <div key={status}>
                  <div className="flex items-center justify-between mb-1">
                    <StatusBadge status={status} />
                    <span className="text-sm font-medium text-foreground">{count}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-muted">
                    <div className="h-full rounded-full gradient-accent transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}

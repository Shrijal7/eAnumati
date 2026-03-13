import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { StatsCard } from "@/components/shared/StatsCard";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockMeetings } from "@/lib/mockData";
import { useAuth } from "@/hooks/useAuth";
import { Calendar, Clock, CheckCircle, FileOutput } from "lucide-react";

export default function MomDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout title="MoM Dashboard">
      <GradientHeader>
        <h1 className="text-2xl md:text-3xl font-bold">MoM Team Dashboard</h1>
        <p className="text-primary-foreground/70 mt-1">Welcome, {user?.name || "Amit Patel"}</p>
      </GradientHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Scheduled" value={mockMeetings.filter(m => m.status === "scheduled").length} icon={Calendar} delay={0} />
        <StatsCard title="In Progress" value={mockMeetings.filter(m => m.status === "in_progress").length} icon={Clock} delay={0.1} />
        <StatsCard title="Completed" value={mockMeetings.filter(m => m.status === "completed").length} icon={CheckCircle} delay={0.2} />
        <StatsCard title="Total Meetings" value={mockMeetings.length} icon={FileOutput} delay={0.3} />
      </div>

      <GlassCard>
        <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Meetings</h2>
        <div className="space-y-4">
          {mockMeetings.map(m => (
            <div key={m.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
              <div>
                <p className="font-medium text-foreground">{m.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{m.projectName} • {m.date}</p>
                <p className="text-xs text-muted-foreground mt-1">{m.attendees.length} attendees</p>
              </div>
              <StatusBadge status={m.status} />
            </div>
          ))}
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}

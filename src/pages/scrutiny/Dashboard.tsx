import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { StatsCard } from "@/components/shared/StatsCard";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockApplications, mockMeetings } from "@/lib/mockData";
import { useAuth } from "@/hooks/useAuth";
import { Clock, CheckCircle, Forward, FileSearch } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function ScrutinyDashboard() {
  const { user } = useAuth();
  const pending = mockApplications.filter(a => ["submitted", "under_scrutiny"].includes(a.status));

  return (
    <DashboardLayout title="Scrutiny Dashboard">
      <GradientHeader>
        <h1 className="text-2xl md:text-3xl font-bold">Scrutiny Dashboard</h1>
        <p className="text-primary-foreground/70 mt-1">Welcome, {user?.name || "Dr. Priya Sharma"}</p>
      </GradientHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Pending Review" value={pending.length} icon={Clock} delay={0} />
        <StatsCard title="Reviewed" value={2} icon={CheckCircle} trend="1 today" trendUp delay={0.1} />
        <StatsCard title="Forwarded to Meeting" value={1} icon={Forward} delay={0.2} />
        <StatsCard title="Total Evaluated" value={mockApplications.length} icon={FileSearch} delay={0.3} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-foreground mb-4">Recent Pending Applications</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pending.map(app => (
                <TableRow key={app.id}>
                  <TableCell className="font-mono text-sm">{app.id}</TableCell>
                  <TableCell className="font-medium">{app.projectName}</TableCell>
                  <TableCell>{app.projectType}</TableCell>
                  <TableCell><StatusBadge status={app.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </GlassCard>

        <GlassCard>
          <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Meetings</h2>
          <div className="space-y-3">
            {mockMeetings.filter(m => m.status === "scheduled").map(m => (
              <div key={m.id} className="p-3 rounded-xl bg-muted/30">
                <p className="text-sm font-medium text-foreground">{m.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{m.date}</p>
                <StatusBadge status={m.status} className="mt-2" />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { StatsCard } from "@/components/shared/StatsCard";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { GlassCard } from "@/components/shared/GlassCard";
import { mockApplications } from "@/lib/mockData";
import { useAuth } from "@/hooks/useAuth";
import { FileText, FilePlus, CheckCircle, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function ProponentDashboard() {
  const { user } = useAuth();
  const apps = mockApplications.filter(a => a.applicant === user?.name || true).slice(0, 5);

  return (
    <DashboardLayout title="Dashboard">
      <GradientHeader>
        <h1 className="text-2xl md:text-3xl font-bold">Welcome back, {user?.name || "User"} 👋</h1>
        <p className="text-primary-foreground/70 mt-1">Here's your environmental clearance overview</p>
      </GradientHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Applications" value={mockApplications.length} icon={FileText} trend="2 this month" trendUp delay={0} />
        <StatsCard title="Drafts" value={mockApplications.filter(a => a.status === "draft").length} icon={FilePlus} delay={0.1} />
        <StatsCard title="Under Review" value={mockApplications.filter(a => ["submitted", "under_scrutiny"].includes(a.status)).length} icon={Clock} delay={0.2} />
        <StatsCard title="Approved" value={mockApplications.filter(a => a.status === "approved").length} icon={CheckCircle} trend="1 this week" trendUp delay={0.3} />
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Recent Applications</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/proponent/applications">View All <ArrowRight className="h-4 w-4 ml-1" /></Link>
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Project Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apps.map(app => (
              <TableRow key={app.id}>
                <TableCell className="font-mono text-sm">{app.id}</TableCell>
                <TableCell className="font-medium">{app.projectName}</TableCell>
                <TableCell>{app.projectType}</TableCell>
                <TableCell><StatusBadge status={app.status} /></TableCell>
                <TableCell className="text-muted-foreground">{app.submittedAt || "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </GlassCard>
    </DashboardLayout>
  );
}

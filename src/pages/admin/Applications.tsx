import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockApplications } from "@/lib/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AdminApplications() {
  return (
    <DashboardLayout title="All Applications">
      <GradientHeader>
        <h1 className="text-2xl font-bold">All Applications</h1>
        <p className="text-primary-foreground/70 mt-1">Overview of all clearance applications</p>
      </GradientHeader>

      <GlassCard>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Applicant</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>State</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Submitted</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockApplications.map(app => (
              <TableRow key={app.id}>
                <TableCell className="font-mono text-sm">{app.id}</TableCell>
                <TableCell className="font-medium">{app.projectName}</TableCell>
                <TableCell>{app.applicant}</TableCell>
                <TableCell>{app.projectType}</TableCell>
                <TableCell>{app.state}</TableCell>
                <TableCell><StatusBadge status={app.status} /></TableCell>
                <TableCell><StatusBadge status={app.paymentStatus} /></TableCell>
                <TableCell className="text-muted-foreground">{app.submittedAt || "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </GlassCard>
    </DashboardLayout>
  );
}

import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockApplications } from "@/lib/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Eye } from "lucide-react";

export default function PendingApplications() {
  const pending = mockApplications.filter(a => ["submitted", "under_scrutiny"].includes(a.status));

  return (
    <DashboardLayout title="Pending Applications">
      <GradientHeader>
        <h1 className="text-2xl font-bold">Pending Applications</h1>
        <p className="text-primary-foreground/70 mt-1">Applications awaiting scrutiny review</p>
      </GradientHeader>

      <GlassCard>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Project Name</TableHead>
              <TableHead>Applicant</TableHead>
              <TableHead>Organization</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pending.map(app => (
              <TableRow key={app.id}>
                <TableCell className="font-mono text-sm">{app.id}</TableCell>
                <TableCell className="font-medium">{app.projectName}</TableCell>
                <TableCell>{app.applicant}</TableCell>
                <TableCell>{app.organization}</TableCell>
                <TableCell>{app.projectType}</TableCell>
                <TableCell><StatusBadge status={app.status} /></TableCell>
                <TableCell className="text-muted-foreground">{app.submittedAt}</TableCell>
                <TableCell>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/scrutiny/review"><Eye className="h-4 w-4 mr-1" /> Review</Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </GlassCard>
    </DashboardLayout>
  );
}

import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockApplications } from "@/lib/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Eye, GitBranch } from "lucide-react";

export default function MyApplications() {
  return (
    <DashboardLayout title="My Applications">
      <GradientHeader>
        <h1 className="text-2xl font-bold">My Applications</h1>
        <p className="text-primary-foreground/70 mt-1">Track all your environmental clearance applications</p>
      </GradientHeader>

      <GlassCard>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Application ID</TableHead>
              <TableHead>Project Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockApplications.map(app => (
              <TableRow key={app.id}>
                <TableCell className="font-mono text-sm">{app.id}</TableCell>
                <TableCell className="font-medium">{app.projectName}</TableCell>
                <TableCell>{app.projectType}</TableCell>
                <TableCell><StatusBadge status={app.status} /></TableCell>
                <TableCell><StatusBadge status={app.paymentStatus} /></TableCell>
                <TableCell className="text-muted-foreground">{app.submittedAt || "—"}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" asChild><Link to="/proponent/timeline"><GitBranch className="h-4 w-4" /></Link></Button>
                    <Button variant="ghost" size="icon"><Eye className="h-4 w-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </GlassCard>
    </DashboardLayout>
  );
}

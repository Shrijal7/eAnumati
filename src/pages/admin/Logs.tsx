import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { mockLogs } from "@/lib/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/shared/StatusBadge";

export default function AdminLogs() {
  return (
    <DashboardLayout title="Activity Logs">
      <GradientHeader>
        <h1 className="text-2xl font-bold">Activity Logs</h1>
        <p className="text-primary-foreground/70 mt-1">Complete activity audit trail</p>
      </GradientHeader>

      <GlassCard>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Action</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockLogs.map(log => (
              <TableRow key={log.id}>
                <TableCell className="font-medium">{log.action}</TableCell>
                <TableCell>{log.user}</TableCell>
                <TableCell><StatusBadge status={log.role === "admin" ? "approved" : log.role === "scrutiny" ? "under_scrutiny" : "submitted"} /></TableCell>
                <TableCell className="text-muted-foreground max-w-xs truncate">{log.details}</TableCell>
                <TableCell className="text-muted-foreground">{log.timestamp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </GlassCard>
    </DashboardLayout>
  );
}

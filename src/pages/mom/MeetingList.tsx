import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockMeetings } from "@/lib/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileOutput } from "lucide-react";

export default function MeetingList() {
  return (
    <DashboardLayout title="Meeting List">
      <GradientHeader>
        <h1 className="text-2xl font-bold">Meeting List</h1>
        <p className="text-primary-foreground/70 mt-1">All EAC committee meetings</p>
      </GradientHeader>

      <GlassCard>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Meeting</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Attendees</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMeetings.map(m => (
              <TableRow key={m.id}>
                <TableCell className="font-medium">{m.title}</TableCell>
                <TableCell>{m.projectName}</TableCell>
                <TableCell>{m.date}</TableCell>
                <TableCell>{m.attendees.length}</TableCell>
                <TableCell><StatusBadge status={m.status} /></TableCell>
                <TableCell>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/mom/generate"><FileOutput className="h-4 w-4 mr-1" /> Generate MoM</Link>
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

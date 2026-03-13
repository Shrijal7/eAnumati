import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockUsers } from "@/lib/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const roleLabels = { proponent: "Proponent", scrutiny: "Scrutiny", mom: "MoM Team", admin: "Admin" };

export default function AdminUsers() {
  return (
    <DashboardLayout title="User Management">
      <GradientHeader>
        <h1 className="text-2xl font-bold">User Management</h1>
        <p className="text-primary-foreground/70 mt-1">Manage platform users and roles</p>
      </GradientHeader>

      <GlassCard>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Organization</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Change Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockUsers.map(u => (
              <TableRow key={u.id}>
                <TableCell className="font-medium">{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.organization}</TableCell>
                <TableCell><StatusBadge status={u.role === "admin" ? "approved" : u.role === "scrutiny" ? "under_scrutiny" : "submitted"} /></TableCell>
                <TableCell>
                  <Select defaultValue={u.role}>
                    <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(roleLabels).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </GlassCard>
    </DashboardLayout>
  );
}

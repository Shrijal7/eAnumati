import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { TimelineTracker } from "@/components/shared/TimelineTracker";
import { mockApplications } from "@/lib/mockData";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function Timeline() {
  const [selectedId, setSelectedId] = useState(mockApplications[0].id);
  const app = mockApplications.find(a => a.id === selectedId)!;

  return (
    <DashboardLayout title="Timeline Tracker">
      <GradientHeader>
        <h1 className="text-2xl font-bold">Application Timeline</h1>
        <p className="text-primary-foreground/70 mt-1">Track the progress of your applications</p>
      </GradientHeader>

      <div className="max-w-lg mx-auto">
        <GlassCard className="mb-6">
          <label className="text-sm font-medium text-foreground mb-2 block">Select Application</label>
          <Select value={selectedId} onValueChange={setSelectedId}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {mockApplications.map(a => (
                <SelectItem key={a.id} value={a.id}>{a.id} — {a.projectName}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-semibold text-foreground mb-6">{app.projectName}</h3>
          <TimelineTracker currentStatus={app.status} />
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}

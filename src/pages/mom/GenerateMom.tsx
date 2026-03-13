import { useState } from "react";
import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { mockMeetings } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileOutput, Lock, Send, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function GenerateMom() {
  const [selectedId, setSelectedId] = useState(mockMeetings[2].id);
  const meeting = mockMeetings.find(m => m.id === selectedId)!;
  const [gist, setGist] = useState(meeting.gist || "");
  const [generated, setGenerated] = useState(false);

  if (generated) {
    return (
      <DashboardLayout title="Generate MoM">
        <div className="flex items-center justify-center min-h-[60vh]">
          <GlassCard className="text-center max-w-md">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
              <CheckCircle className="h-20 w-20 mx-auto text-success mb-4" />
            </motion.div>
            <h2 className="text-2xl font-bold text-foreground mb-2">MoM Generated!</h2>
            <p className="text-muted-foreground mb-6">Minutes of Meeting has been generated and sent to Admin for review.</p>
            <Button variant="outline" onClick={() => setGenerated(false)}>Generate Another</Button>
          </GlassCard>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Generate MoM">
      <GradientHeader>
        <h1 className="text-2xl font-bold">Generate Minutes of Meeting</h1>
        <p className="text-primary-foreground/70 mt-1">Create and export meeting minutes</p>
      </GradientHeader>

      <div className="max-w-2xl mx-auto space-y-6">
        <GlassCard>
          <Label>Select Meeting</Label>
          <Select value={selectedId} onValueChange={v => { setSelectedId(v); const m = mockMeetings.find(x => x.id === v); setGist(m?.gist || ""); }}>
            <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
            <SelectContent>
              {mockMeetings.map(m => (
                <SelectItem key={m.id} value={m.id}>{m.title} — {m.date}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </GlassCard>

        <GlassCard>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div><p className="text-sm text-muted-foreground">Project</p><p className="font-medium">{meeting.projectName}</p></div>
            <div><p className="text-sm text-muted-foreground">Date</p><p className="font-medium">{meeting.date}</p></div>
            <div className="col-span-2"><p className="text-sm text-muted-foreground">Attendees</p><p className="font-medium">{meeting.attendees.join(", ")}</p></div>
          </div>
        </GlassCard>

        <GlassCard>
          <Label>Meeting Gist / Notes</Label>
          <Textarea className="mt-1.5" value={gist} onChange={e => setGist(e.target.value)} placeholder="Write the meeting proceedings, decisions, and recommendations..." rows={8} />
        </GlassCard>

        <div className="flex gap-3 justify-end">
          <Button variant="outline"><Lock className="h-4 w-4 mr-2" /> Lock Document</Button>
          <Button variant="outline"><FileOutput className="h-4 w-4 mr-2" /> Export PDF</Button>
          <Button className="gradient-accent border-0 text-accent-foreground" onClick={() => setGenerated(true)}>
            <Send className="h-4 w-4 mr-2" /> Send to Admin
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockApplications } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, XCircle, FileQuestion, Forward, FileText } from "lucide-react";
import { useState } from "react";

export default function ReviewApplication() {
  const app = mockApplications.find(a => a.status === "under_scrutiny") || mockApplications[1];
  const [remarks, setRemarks] = useState("");

  return (
    <DashboardLayout title="Review Application">
      <GradientHeader>
        <h1 className="text-2xl font-bold">Review: {app.projectName}</h1>
        <p className="text-primary-foreground/70 mt-1">{app.id} • {app.projectType}</p>
      </GradientHeader>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard>
            <h3 className="text-lg font-semibold text-foreground mb-4">Project Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-muted-foreground">Applicant</p><p className="font-medium">{app.applicant}</p></div>
              <div><p className="text-sm text-muted-foreground">Organization</p><p className="font-medium">{app.organization}</p></div>
              <div><p className="text-sm text-muted-foreground">State</p><p className="font-medium">{app.state}</p></div>
              <div><p className="text-sm text-muted-foreground">District</p><p className="font-medium">{app.district}</p></div>
              <div><p className="text-sm text-muted-foreground">Status</p><StatusBadge status={app.status} /></div>
              <div><p className="text-sm text-muted-foreground">Fee</p><p className="font-medium">₹{app.fee.toLocaleString()}</p></div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-semibold text-foreground mb-4">Documents</h3>
            <div className="space-y-3">
              {app.documents.map(doc => (
                <div key={doc.name} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium">{doc.name}</span>
                  </div>
                  <StatusBadge status={doc.uploaded ? "completed" : "pending"} />
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-semibold text-foreground mb-4">Review Remarks</h3>
            <Textarea value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Enter your review remarks..." rows={4} />
          </GlassCard>
        </div>

        <div className="space-y-4">
          <GlassCard>
            <h3 className="text-lg font-semibold text-foreground mb-4">Actions</h3>
            <div className="space-y-3">
              <Button className="w-full bg-success text-success-foreground hover:bg-success/90">
                <CheckCircle className="h-4 w-4 mr-2" /> Approve
              </Button>
              <Button className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90">
                <XCircle className="h-4 w-4 mr-2" /> Reject
              </Button>
              <Button variant="outline" className="w-full">
                <FileQuestion className="h-4 w-4 mr-2" /> Request Document
              </Button>
              <Button className="w-full gradient-accent border-0 text-accent-foreground">
                <Forward className="h-4 w-4 mr-2" /> Forward to Meeting
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

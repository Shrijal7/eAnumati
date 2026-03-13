import { useState } from "react";
import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowRight, Upload, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const steps = ["Project Info", "Location", "Documents", "Review"];

export default function ApplyProject() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    projectName: "", projectType: "", description: "",
    state: "", district: "", area: "",
    docs: [] as string[],
  });

  if (submitted) {
    return (
      <DashboardLayout title="Apply for Project">
        <div className="flex items-center justify-center min-h-[60vh]">
          <GlassCard className="text-center max-w-md">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
              <CheckCircle className="h-20 w-20 mx-auto text-success mb-4" />
            </motion.div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Application Submitted!</h2>
            <p className="text-muted-foreground mb-6">Your application has been submitted successfully. You can track its progress in My Applications.</p>
            <Button className="gradient-accent border-0 text-accent-foreground" onClick={() => { setSubmitted(false); setStep(0); }}>
              Submit Another
            </Button>
          </GlassCard>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Apply for Project">
      <GradientHeader>
        <h1 className="text-2xl font-bold">Apply for Environmental Clearance</h1>
        <p className="text-primary-foreground/70 mt-1">Complete all steps to submit your application</p>
      </GradientHeader>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
              i <= step ? "gradient-accent text-accent-foreground" : "bg-muted text-muted-foreground"
            }`}>
              {i + 1}
            </div>
            <span className={`text-sm hidden sm:inline ${i <= step ? "text-foreground font-medium" : "text-muted-foreground"}`}>{s}</span>
            {i < steps.length - 1 && <div className={`w-8 h-0.5 ${i < step ? "bg-accent" : "bg-border"}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <GlassCard className="max-w-2xl mx-auto">
            {step === 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Project Information</h3>
                <div><Label>Project Name</Label><Input className="mt-1.5" value={form.projectName} onChange={e => setForm({...form, projectName: e.target.value})} placeholder="Enter project name" /></div>
                <div>
                  <Label>Project Type</Label>
                  <Select value={form.projectType} onValueChange={v => setForm({...form, projectType: v})}>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                      <SelectItem value="Industrial">Industrial</SelectItem>
                      <SelectItem value="Renewable Energy">Renewable Energy</SelectItem>
                      <SelectItem value="Mining">Mining</SelectItem>
                      <SelectItem value="Commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Description</Label><Textarea className="mt-1.5" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Describe your project" rows={4} /></div>
              </div>
            )}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Location Details</h3>
                <div><Label>State</Label><Input className="mt-1.5" value={form.state} onChange={e => setForm({...form, state: e.target.value})} placeholder="State" /></div>
                <div><Label>District</Label><Input className="mt-1.5" value={form.district} onChange={e => setForm({...form, district: e.target.value})} placeholder="District" /></div>
                <div><Label>Project Area (hectares)</Label><Input className="mt-1.5" value={form.area} onChange={e => setForm({...form, area: e.target.value})} placeholder="Area" type="number" /></div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Upload Documents</h3>
                {["EIA Report", "Environmental Management Plan", "Public Hearing Report", "Land Use Certificate", "NOC from Pollution Board"].map(doc => (
                  <div key={doc} className="flex items-center justify-between p-3 rounded-xl border border-border bg-muted/30">
                    <span className="text-sm font-medium text-foreground">{doc}</span>
                    <Button variant="outline" size="sm"><Upload className="h-4 w-4 mr-1" /> Upload</Button>
                  </div>
                ))}
              </div>
            )}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Review & Submit</h3>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 rounded-xl bg-muted/30"><span className="text-sm text-muted-foreground">Project Name</span><span className="text-sm font-medium">{form.projectName || "—"}</span></div>
                  <div className="flex justify-between p-3 rounded-xl bg-muted/30"><span className="text-sm text-muted-foreground">Type</span><span className="text-sm font-medium">{form.projectType || "—"}</span></div>
                  <div className="flex justify-between p-3 rounded-xl bg-muted/30"><span className="text-sm text-muted-foreground">Location</span><span className="text-sm font-medium">{form.state && form.district ? `${form.district}, ${form.state}` : "—"}</span></div>
                  <div className="flex justify-between p-3 rounded-xl bg-muted/30"><span className="text-sm text-muted-foreground">Area</span><span className="text-sm font-medium">{form.area ? `${form.area} hectares` : "—"}</span></div>
                  <div className="flex justify-between p-3 rounded-xl bg-muted/30"><span className="text-sm text-muted-foreground">Fee</span><span className="text-sm font-bold text-foreground">₹45,000</span></div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0}>
                <ArrowLeft className="h-4 w-4 mr-1" /> Previous
              </Button>
              {step < 3 ? (
                <Button className="gradient-accent border-0 text-accent-foreground" onClick={() => setStep(s => s + 1)}>
                  Next <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              ) : (
                <Button className="gradient-accent border-0 text-accent-foreground" onClick={() => setSubmitted(true)}>
                  Submit Application <CheckCircle className="h-4 w-4 ml-1" />
                </Button>
              )}
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </DashboardLayout>
  );
}

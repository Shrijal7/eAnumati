import { useState } from "react";
import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { GradientHeader } from "@/components/shared/GradientHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";
import { CheckCircle, CreditCard, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";

export default function Payment() {
  const [paid, setPaid] = useState(false);

  if (paid) {
    return (
      <DashboardLayout title="Payment">
        <div className="flex items-center justify-center min-h-[60vh]">
          <GlassCard className="text-center max-w-md">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
              <CheckCircle className="h-20 w-20 mx-auto text-success mb-4" />
            </motion.div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h2>
            <p className="text-muted-foreground mb-2">Transaction ID: TXN-2024-78392</p>
            <p className="text-muted-foreground mb-6">Amount: ₹45,000</p>
            <Button variant="outline" onClick={() => setPaid(false)}>Make Another Payment</Button>
          </GlassCard>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Payment">
      <GradientHeader>
        <h1 className="text-2xl font-bold">Payment</h1>
        <p className="text-primary-foreground/70 mt-1">Pay your environmental clearance fee</p>
      </GradientHeader>

      <div className="max-w-md mx-auto">
        <GlassCard>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl gradient-accent">
              <IndianRupee className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Fee Breakdown</h3>
              <p className="text-sm text-muted-foreground">EC-2024-003 — Chennai Industrial Corridor</p>
            </div>
          </div>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between p-3 rounded-xl bg-muted/30"><span className="text-sm text-muted-foreground">Application Fee</span><span className="text-sm font-medium">₹25,000</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-muted/30"><span className="text-sm text-muted-foreground">Processing Fee</span><span className="text-sm font-medium">₹15,000</span></div>
            <div className="flex justify-between p-3 rounded-xl bg-muted/30"><span className="text-sm text-muted-foreground">GST (18%)</span><span className="text-sm font-medium">₹5,000</span></div>
            <div className="flex justify-between p-4 rounded-xl gradient-primary text-primary-foreground"><span className="font-semibold">Total</span><span className="font-bold text-lg">₹45,000</span></div>
          </div>
          <Button className="w-full gradient-accent border-0 text-accent-foreground h-12 text-lg" onClick={() => setPaid(true)}>
            <CreditCard className="h-5 w-5 mr-2" /> Pay Now
          </Button>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}

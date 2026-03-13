import { cn } from "@/lib/utils";
import { Check, Clock, Circle } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  { key: "submitted", label: "Submitted" },
  { key: "under_scrutiny", label: "Under Scrutiny" },
  { key: "meeting_scheduled", label: "Meeting Scheduled" },
  { key: "approved", label: "Approved / Rejected" },
];

const stepOrder = ["draft", "submitted", "under_scrutiny", "meeting_scheduled", "approved", "rejected"];

interface TimelineTrackerProps {
  currentStatus: string;
  className?: string;
}

export function TimelineTracker({ currentStatus, className }: TimelineTrackerProps) {
  const currentIndex = stepOrder.indexOf(currentStatus);
  const isRejected = currentStatus === "rejected";

  return (
    <div className={cn("flex flex-col gap-0", className)}>
      {steps.map((step, i) => {
        const stepIdx = stepOrder.indexOf(step.key);
        const isCompleted = currentIndex > stepIdx || (currentStatus === "approved" && step.key === "approved");
        const isCurrent = currentIndex === stepIdx;
        const isLast = i === steps.length - 1;

        return (
          <motion.div
            key={step.key}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="flex items-start gap-4"
          >
            <div className="flex flex-col items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all",
                isCompleted ? "gradient-accent border-transparent" :
                isCurrent ? "border-cyan bg-cyan/10" :
                "border-border bg-muted"
              )}>
                {isCompleted ? (
                  <Check className="h-5 w-5 text-accent-foreground" />
                ) : isCurrent ? (
                  <Clock className="h-5 w-5 text-cyan" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
              {!isLast && (
                <div className={cn(
                  "w-0.5 h-16",
                  isCompleted ? "bg-accent" : "bg-border"
                )} />
              )}
            </div>
            <div className="pt-2">
              <p className={cn(
                "font-semibold text-sm",
                isCompleted ? "text-foreground" :
                isCurrent ? "text-cyan" :
                "text-muted-foreground"
              )}>
                {isRejected && step.key === "approved" ? "Rejected" : step.label}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {isCompleted ? "Completed" : isCurrent ? "In Progress" : "Pending"}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

import { cn } from "@/lib/utils";
import { statusColors, statusLabels } from "@/lib/mockData";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
      statusColors[status] || "bg-muted text-muted-foreground",
      className
    )}>
      {statusLabels[status] || status}
    </span>
  );
}

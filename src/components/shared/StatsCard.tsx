import { GlassCard } from "./GlassCard";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  className?: string;
  delay?: number;
}

export function StatsCard({ title, value, icon: Icon, trend, trendUp, className, delay = 0 }: StatsCardProps) {
  return (
    <GlassCard hover delay={delay} className={cn("relative overflow-hidden", className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold mt-2 text-foreground">{value}</p>
          {trend && (
            <p className={cn("text-xs mt-2 font-medium", trendUp ? "text-success" : "text-destructive")}>
              {trendUp ? "↑" : "↓"} {trend}
            </p>
          )}
        </div>
        <div className="p-3 rounded-xl gradient-accent">
          <Icon className="h-6 w-6 text-accent-foreground" />
        </div>
      </div>
    </GlassCard>
  );
}

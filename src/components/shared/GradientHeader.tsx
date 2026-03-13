import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GradientHeaderProps {
  children: ReactNode;
  className?: string;
}

export function GradientHeader({ children, className }: GradientHeaderProps) {
  return (
    <div className={cn("gradient-primary rounded-2xl p-8 text-primary-foreground mb-8", className)}>
      {children}
    </div>
  );
}

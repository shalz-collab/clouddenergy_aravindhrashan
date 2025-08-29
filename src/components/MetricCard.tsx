import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  change?: string;
  changeType?: "increase" | "decrease" | "neutral";
  icon?: ReactNode;
  className?: string;
}

export default function MetricCard({
  title,
  value,
  unit,
  change,
  changeType = "neutral",
  icon,
  className,
}: MetricCardProps) {
  return (
    <div className={cn("bg-card p-6 rounded-xl shadow-card border border-border", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </div>
      
      <div className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-foreground">{value}</span>
          {unit && <span className="text-lg text-muted-foreground">{unit}</span>}
        </div>
        
        {change && (
          <div className="flex items-center gap-1">
            <span
              className={cn(
                "text-sm font-medium",
                changeType === "increase" && "text-energy-green",
                changeType === "decrease" && "text-destructive",
                changeType === "neutral" && "text-muted-foreground"
              )}
            >
              {changeType === "increase" && "↗ "}
              {changeType === "decrease" && "↘ "}
              {change}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
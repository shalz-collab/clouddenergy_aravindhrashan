import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatusCardProps {
  title: string;
  subtitle?: string;
  status: "active" | "inactive" | "warning";
  value?: string;
  icon?: ReactNode;
  className?: string;
}

export default function StatusCard({
  title,
  subtitle,
  status,
  value,
  icon,
  className,
}: StatusCardProps) {
  const statusColors = {
    active: "text-energy-green",
    inactive: "text-muted-foreground",
    warning: "text-warning",
  };

  const statusDots = {
    active: "bg-energy-green",
    inactive: "bg-muted-foreground",
    warning: "bg-warning",
  };

  return (
    <div className={cn("bg-card p-4 rounded-xl shadow-card border border-border", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
              {icon}
            </div>
          )}
          <div>
            <h4 className="font-medium text-foreground">{title}</h4>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {value && <span className="text-sm font-medium text-foreground">{value}</span>}
          <div className="flex items-center gap-1">
            <div className={cn("w-2 h-2 rounded-full", statusDots[status])} />
            <span className={cn("text-sm font-medium capitalize", statusColors[status])}>
              {status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
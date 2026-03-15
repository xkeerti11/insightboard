import { cn } from "@/lib/utils";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconBgColor: string;
}

export function MetricCard({ title, value, change, changeType, icon: Icon, iconBgColor }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
          <div className="mt-2 flex items-center gap-1">
            {changeType === "positive" ? (
              <TrendingUp className="h-4 w-4 text-emerald-500" />
            ) : changeType === "negative" ? (
              <TrendingDown className="h-4 w-4 text-red-500" />
            ) : null}
            <span
              className={cn(
                "text-sm font-medium",
                changeType === "positive" && "text-emerald-500",
                changeType === "negative" && "text-red-500",
                changeType === "neutral" && "text-slate-500"
              )}
            >
              {change}
            </span>
            <span className="text-sm text-slate-400">from last month</span>
          </div>
        </div>
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-lg", iconBgColor)}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

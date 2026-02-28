import { cn } from "@/lib/utils";
import type { StatsCardProps } from "@/types";

export default function StatsCard({ title, value, change, trend, icon }: StatsCardProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
      {change && (
        <p
          className={cn(
            "mt-1 text-sm",
            trend === "up" && "text-green-600",
            trend === "down" && "text-red-600",
            trend === "neutral" && "text-gray-500"
          )}
        >
          {trend === "up" && "↑ "}
          {trend === "down" && "↓ "}
          {change}
        </p>
      )}
    </div>
  );
}

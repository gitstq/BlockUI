import React from "react";
import { cn, formatCompact } from "../../lib/utils";
import type { StatCardProps, TrendDirection } from "../../types";

const COLOR_MAP = {
  default: {
    bg: "bg-[var(--bui-bg-secondary)]",
    icon: "text-[var(--bui-text-secondary)]",
    trend: "text-[var(--bui-text-secondary)]",
  },
  blue: {
    bg: "bg-[var(--bui-info-bg)]",
    icon: "text-[var(--bui-info)]",
    trend: "text-[var(--bui-info)]",
  },
  green: {
    bg: "bg-[var(--bui-success-bg)]",
    icon: "text-[var(--bui-success)]",
    trend: "text-[var(--bui-success)]",
  },
  red: {
    bg: "bg-[var(--bui-danger-bg)]",
    icon: "text-[var(--bui-danger)]",
    trend: "text-[var(--bui-danger)]",
  },
  amber: {
    bg: "bg-[var(--bui-warning-bg)]",
    icon: "text-[var(--bui-warning)]",
    trend: "text-[var(--bui-warning)]",
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-950",
    icon: "text-purple-500 dark:text-purple-400",
    trend: "text-purple-500 dark:text-purple-400",
  },
  cyan: {
    bg: "bg-cyan-50 dark:bg-cyan-950",
    icon: "text-cyan-500 dark:text-cyan-400",
    trend: "text-cyan-500 dark:text-cyan-400",
  },
};

function TrendIcon({ direction }: { direction: TrendDirection }) {
  if (direction === "up") {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    );
  }
  if (direction === "down") {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
        <polyline points="17 18 23 18 23 12" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function StatCard({
  title,
  value,
  formattedValue,
  trend,
  trendValue,
  description,
  icon,
  color = "default",
  loading = false,
  onClick,
  className,
}: StatCardProps) {
  const colors = COLOR_MAP[color];
  const displayValue = formattedValue ?? (typeof value === "number" ? formatCompact(value) : String(value));

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--bui-radius-lg)] border border-[var(--bui-border)] bg-[var(--bui-bg)] p-5 transition-shadow",
        onClick && "cursor-pointer hover:shadow-[var(--bui-shadow-md)]",
        className
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[var(--bui-text-secondary)] truncate">{title}</p>
          {loading ? (
            <div className="mt-2 h-8 w-32 bui-skeleton" />
          ) : (
            <p className="mt-2 text-2xl font-bold text-[var(--bui-text)] tracking-tight">{displayValue}</p>
          )}
          <div className="mt-2 flex items-center gap-2">
            {trend && trendValue !== undefined && (
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 text-xs font-medium",
                  trend === "up" && "text-[var(--bui-success)]",
                  trend === "down" && "text-[var(--bui-danger)]",
                  trend === "flat" && "text-[var(--bui-text-tertiary)]"
                )}
              >
                <TrendIcon direction={trend} />
                {Math.abs(trendValue)}%
              </span>
            )}
            {description && (
              <span className="text-xs text-[var(--bui-text-tertiary)]">{description}</span>
            )}
          </div>
        </div>
        {icon && (
          <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--bui-radius-md)]", colors.bg)}>
            <span className={cn("h-5 w-5", colors.icon)}>{icon}</span>
          </div>
        )}
      </div>
    </div>
  );
}

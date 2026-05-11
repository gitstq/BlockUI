import React from "react";
import { cn } from "../../lib/utils";
import type { ChartPanelProps } from "../../types";

export function ChartPanel({
  title,
  description,
  loading = false,
  emptyMessage = "No data to display",
  actions,
  children,
  className,
}: ChartPanelProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--bui-radius-lg)] border border-[var(--bui-border)] bg-[var(--bui-bg)] overflow-hidden",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--bui-border)] px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--bui-text)]">{title}</h3>
          {description && (
            <p className="mt-0.5 text-xs text-[var(--bui-text-secondary)]">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      {/* Content */}
      <div className="p-5">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-3">
              <svg className="h-8 w-8 bui-animate-spin text-[var(--bui-primary)]" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span className="text-sm text-[var(--bui-text-tertiary)]">Loading chart data...</span>
            </div>
          </div>
        ) : !children ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <svg className="mx-auto h-12 w-12 text-[var(--bui-text-tertiary)] opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 16l4-8 4 4 4-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="mt-3 text-sm text-[var(--bui-text-tertiary)]">{emptyMessage}</p>
            </div>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

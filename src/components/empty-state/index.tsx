import React from "react";
import { cn } from "../../lib/utils";
import type { EmptyStateProps } from "../../types";

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  illustration,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-6 py-12 text-center",
        className
      )}
    >
      {/* Illustration or Icon */}
      {illustration ? (
        <img
          src={illustration}
          alt=""
          className="mb-6 h-32 w-32 object-contain opacity-60"
        />
      ) : icon ? (
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bui-bg-tertiary)] text-[var(--bui-text-tertiary)]">
          <span className="h-8 w-8">{icon}</span>
        </div>
      ) : (
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bui-bg-tertiary)]">
          <svg className="h-8 w-8 text-[var(--bui-text-tertiary)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}

      {/* Title */}
      <h3 className="text-base font-semibold text-[var(--bui-text)]">{title}</h3>

      {/* Description */}
      {description && (
        <p className="mt-1.5 max-w-sm text-sm text-[var(--bui-text-secondary)]">{description}</p>
      )}

      {/* Actions */}
      {(actionLabel || secondaryActionLabel) && (
        <div className="mt-5 flex items-center gap-3">
          {actionLabel && (
            <button
              type="button"
              onClick={onAction}
              className={cn(
                "inline-flex items-center rounded-[var(--bui-radius)] px-4 py-2 text-sm font-medium transition-colors",
                "bg-[var(--bui-primary)] text-[var(--bui-primary-foreground)] hover:bg-[var(--bui-primary-hover)]",
                "focus:outline-none focus:ring-2 focus:ring-[var(--bui-primary)] focus:ring-offset-2"
              )}
            >
              {actionLabel}
            </button>
          )}
          {secondaryActionLabel && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className={cn(
                "inline-flex items-center rounded-[var(--bui-radius)] px-4 py-2 text-sm font-medium transition-colors",
                "border border-[var(--bui-border)] bg-[var(--bui-bg)] text-[var(--bui-text)] hover:bg-[var(--bui-bg-hover)]",
                "focus:outline-none focus:ring-2 focus:ring-[var(--bui-primary)] focus:ring-offset-2"
              )}
            >
              {secondaryActionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

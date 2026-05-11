import React, { useCallback } from "react";
import { cn } from "../../lib/utils";
import type { ConfirmDialogProps, ConfirmVariant } from "../../types";

const VARIANT_STYLES: Record<ConfirmVariant, { icon: string; confirmClass: string }> = {
  default: {
    icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    confirmClass: "bg-[var(--bui-primary)] text-[var(--bui-primary-foreground)] hover:bg-[var(--bui-primary-hover)]",
  },
  danger: {
    icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z",
    confirmClass: "bg-[var(--bui-danger)] text-white hover:opacity-90",
  },
  warning: {
    icon: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    confirmClass: "bg-[var(--bui-warning)] text-white hover:opacity-90",
  },
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  variant = "default",
  loading = false,
  icon: customIcon,
}: ConfirmDialogProps) {
  const handleConfirm = useCallback(async () => {
    await onConfirm();
  }, [onConfirm]);

  const handleCancel = useCallback(() => {
    onCancel?.();
    onOpenChange(false);
  }, [onCancel, onOpenChange]);

  const styles = VARIANT_STYLES[variant];

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm bui-animate-fade-in"
        onClick={handleCancel}
      />

      {/* Dialog */}
      <div className="relative z-10 w-full max-w-md rounded-[var(--bui-radius-xl)] border border-[var(--bui-border)] bg-[var(--bui-bg)] shadow-[var(--bui-shadow-lg)] bui-animate-scale-in">
        <div className="p-6">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            {customIcon ? (
              <div className="flex h-12 w-12 items-center justify-center">{customIcon}</div>
            ) : (
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full",
                  variant === "danger" && "bg-[var(--bui-danger-bg)]",
                  variant === "warning" && "bg-[var(--bui-warning-bg)]",
                  variant === "default" && "bg-[var(--bui-info-bg)]"
                )}
              >
                <svg
                  className={cn(
                    "h-6 w-6",
                    variant === "danger" && "text-[var(--bui-danger)]",
                    variant === "warning" && "text-[var(--bui-warning)]",
                    variant === "default" && "text-[var(--bui-info)]"
                  )}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={styles.icon} />
                </svg>
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className="text-center text-base font-semibold text-[var(--bui-text)]">{title}</h3>

          {/* Description */}
          {description && (
            <p className="mt-2 text-center text-sm text-[var(--bui-text-secondary)]">{description}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-[var(--bui-border)] px-6 py-4">
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className={cn(
              "inline-flex items-center justify-center rounded-[var(--bui-radius)] px-4 py-2 text-sm font-medium transition-colors",
              "border border-[var(--bui-border)] bg-[var(--bui-bg)] text-[var(--bui-text)] hover:bg-[var(--bui-bg-hover)]",
              "focus:outline-none focus:ring-2 focus:ring-[var(--bui-primary)] focus:ring-offset-2",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className={cn(
              "inline-flex items-center justify-center rounded-[var(--bui-radius)] px-4 py-2 text-sm font-medium transition-colors",
              "focus:outline-none focus:ring-2 focus:ring-offset-2",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              styles.confirmClass
            )}
          >
            {loading ? (
              <>
                <svg className="mr-2 h-4 w-4 bui-animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing...
              </>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

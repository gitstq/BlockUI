import React, { Component, type ErrorInfo, type ReactNode } from "react";
import { cn } from "../../lib/utils";
import type { ErrorBoundaryProps, ErrorBoundaryState } from "../../types";

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.props.onError?.(error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.handleReset);
      }

      return (
        <div className="flex min-h-[200px] flex-col items-center justify-center rounded-[var(--bui-radius-lg)] border border-[var(--bui-danger)] bg-[var(--bui-danger-bg)] p-6 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bui-danger)] bg-opacity-20">
            <svg className="h-6 w-6 text-[var(--bui-danger)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-[var(--bui-danger-text)]">Something went wrong</h3>
          <p className="mt-1 max-w-md text-xs text-[var(--bui-danger-text)] opacity-80">
            {this.state.error.message}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-4 inline-flex items-center rounded-[var(--bui-radius)] bg-[var(--bui-danger)] px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 transition-opacity"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

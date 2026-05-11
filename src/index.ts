/**
 * BlockUI — Premium data-dense component library for React + Tailwind CSS
 *
 * @packageDocumentation
 */

// Components
export { DataTable } from "./components/data-table";
export { SchemaForm } from "./components/schema-form";
export { FilterBar } from "./components/filter-bar";
export { StatCard } from "./components/stat-card";
export { ChartPanel } from "./components/chart-panel";
export { SidebarLayout } from "./components/sidebar-layout";
export { CommandPalette } from "./components/command-palette";
export { EmptyState } from "./components/empty-state";
export { ErrorBoundary } from "./components/error-boundary";
export { ConfirmDialog } from "./components/confirm-dialog";

// Types
export type {
  // DataTable
  ColumnDef,
  SortConfig,
  SortDirection,
  PaginationState,
  RowSelectionState,
  DataTableProps,
  // SchemaForm
  FieldType,
  FieldOption,
  ValidationRule,
  SchemaField,
  SchemaFormProps,
  FormErrors,
  // FilterBar
  FilterOperator,
  FilterCondition,
  FilterBarProps,
  // StatCard
  StatCardProps,
  TrendDirection,
  // ChartPanel
  ChartPanelProps,
  ChartType,
  // SidebarLayout
  SidebarLayoutProps,
  SidebarItem,
  // CommandPalette
  CommandPaletteProps,
  CommandItem,
  // EmptyState
  EmptyStateProps,
  // ErrorBoundary
  ErrorBoundaryProps,
  ErrorBoundaryState,
  // ConfirmDialog
  ConfirmDialogProps,
  ConfirmVariant,
} from "./types";

// Utilities
export { cn, uid, formatCompact, debounce, throttle, deepClone, pick, omit, safeJsonParse, capitalize, sleep } from "./lib/utils";

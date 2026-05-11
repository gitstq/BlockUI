/** Core type definitions for BlockUI components */

// ============================================================
// DataTable Types
// ============================================================

export type SortDirection = "asc" | "desc" | null;

export interface SortConfig<T = Record<string, unknown>> {
  key: keyof T & string;
  direction: SortDirection;
}

export interface ColumnDef<T = Record<string, unknown>> {
  /** Unique column identifier */
  key: string;
  /** Display header label */
  header: string;
  /** Enable sorting for this column */
  sortable?: boolean;
  /** Enable column hiding */
  hideable?: boolean;
  /** Column width (CSS value) */
  width?: string;
  /** Minimum column width */
  minWidth?: string;
  /** Text alignment */
  align?: "left" | "center" | "right";
  /** Custom cell renderer */
  cell?: (value: T[keyof T], row: T, index: number) => React.ReactNode;
  /** Custom header renderer */
  headerCell?: () => React.ReactNode;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

export interface RowSelectionState {
  selectedKeys: Set<string>;
  isAllSelected: boolean;
  isIndeterminate: boolean;
}

export interface DataTableProps<T = Record<string, unknown>> {
  /** Column definitions */
  columns: ColumnDef<T>[];
  /** Data rows */
  data: T[];
  /** Unique row key accessor */
  rowKey?: keyof T & string;
  /** Enable row selection */
  selectable?: boolean;
  /** Enable sorting */
  sortable?: boolean;
  /** Enable pagination */
  paginated?: boolean;
  /** Default page size */
  defaultPageSize?: number;
  /** Page size options */
  pageSizeOptions?: number[];
  /** Loading state */
  loading?: boolean;
  /** Empty state message */
  emptyMessage?: string;
  /** Row click handler */
  onRowClick?: (row: T, index: number) => void;
  /** Selection change handler */
  onSelectionChange?: (selectedKeys: Set<string>, selectedRows: T[]) => void;
  /** Sort change handler */
  onSortChange?: (sort: SortConfig<T>) => void;
  /** Page change handler */
  onPageChange?: (page: number, pageSize: number) => void;
  /** Custom row class name */
  rowClassName?: (row: T, index: number) => string;
  /** Compact mode */
  compact?: boolean;
  /** Striped rows */
  striped?: boolean;
  /** Hover highlight */
  hoverable?: boolean;
  /** Border style */
  bordered?: boolean;
  /** Additional CSS class */
  className?: string;
}

// ============================================================
// SchemaForm Types
// ============================================================

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "select"
  | "multiselect"
  | "checkbox"
  | "switch"
  | "radio"
  | "date"
  | "time"
  | "datetime"
  | "email"
  | "password"
  | "url"
  | "color"
  | "file"
  | "group";

export interface FieldOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface ValidationRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  patternMessage?: string;
  validator?: (value: unknown, formValues: Record<string, unknown>) => string | true;
}

export interface SchemaField {
  /** Unique field name */
  name: string;
  /** Display label */
  label: string;
  /** Field type */
  type: FieldType;
  /** Default value */
  defaultValue?: unknown;
  /** Placeholder text */
  placeholder?: string;
  /** Help text below field */
  helpText?: string;
  /** Select options */
  options?: FieldOption[];
  /** Validation rules */
  validation?: ValidationRule;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Whether field is read-only */
  readOnly?: boolean;
  /** Field width (1-12 grid) */
  span?: number;
  /** Conditional visibility */
  visibleWhen?: (values: Record<string, unknown>) => boolean;
  /** Nested fields for group type */
  fields?: SchemaField[];
  /** Additional CSS class */
  className?: string;
}

export interface SchemaFormProps {
  /** Field schema definitions */
  schema: SchemaField[];
  /** Form submission handler */
  onSubmit: (values: Record<string, unknown>) => void | Promise<void>;
  /** Default form values */
  defaultValues?: Record<string, unknown>;
  /** Submit button text */
  submitText?: string;
  /** Show cancel button */
  showCancel?: boolean;
  /** Cancel button text */
  cancelText?: string;
  /** Cancel handler */
  onCancel?: () => void;
  /** Loading state */
  loading?: boolean;
  /** Layout mode */
  layout?: "horizontal" | "vertical" | "inline";
  /** Label column width (horizontal layout) */
  labelWidth?: string;
  /** Column count for grid layout */
  columns?: 1 | 2 | 3 | 4;
  /** Additional CSS class */
  className?: string;
}

export interface FormErrors {
  [fieldName: string]: string;
}

// ============================================================
// FilterBar Types
// ============================================================

export type FilterOperator =
  | "eq"
  | "neq"
  | "contains"
  | "notContains"
  | "startsWith"
  | "endsWith"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "in"
  | "notIn"
  | "between"
  | "isEmpty"
  | "isNotEmpty";

export interface FilterCondition {
  id: string;
  field: string;
  label: string;
  operator: FilterOperator;
  value: unknown;
  type: FieldType;
}

export interface FilterBarProps {
  /** Available filter fields */
  fields: Array<{
    key: string;
    label: string;
    type: FieldType;
    options?: FieldOption[];
  }>;
  /** Active filters */
  filters?: FilterCondition[];
  /** Filter change handler */
  onFilterChange?: (filters: FilterCondition[]) => void;
  /** Maximum number of active filters */
  maxFilters?: number;
  /** Placeholder text */
  placeholder?: string;
  /** Additional CSS class */
  className?: string;
}

// ============================================================
// StatCard Types
// ============================================================

export type TrendDirection = "up" | "down" | "flat";

export interface StatCardProps {
  /** Card title */
  title: string;
  /** Primary value */
  value: string | number;
  /** Optional formatted value (e.g., currency) */
  formattedValue?: string;
  /** Trend direction */
  trend?: TrendDirection;
  /** Trend percentage */
  trendValue?: number;
  /** Description text */
  description?: string;
  /** Icon element */
  icon?: React.ReactNode;
  /** Accent color */
  color?: "default" | "blue" | "green" | "red" | "amber" | "purple" | "cyan";
  /** Loading state */
  loading?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Additional CSS class */
  className?: string;
}

// ============================================================
// ChartPanel Types
// ============================================================

export type ChartType = "line" | "bar" | "area" | "pie" | "donut";

export interface ChartPanelProps {
  /** Panel title */
  title: string;
  /** Chart type */
  type?: ChartType;
  /** Description text */
  description?: string;
  /** Loading state */
  loading?: boolean;
  /** Empty state message */
  emptyMessage?: string;
  /** Header actions (right side) */
  actions?: React.ReactNode;
  /** Chart content (user provides their own chart) */
  children?: React.ReactNode;
  /** Additional CSS class */
  className?: string;
}

// ============================================================
// SidebarLayout Types
// ============================================================

export interface SidebarItem {
  /** Unique key */
  key: string;
  /** Display label */
  label: string;
  /** Icon element */
  icon?: React.ReactNode;
  /** Nested children */
  children?: SidebarItem[];
  /** Disabled state */
  disabled?: boolean;
  /** Badge count */
  badge?: string | number;
  /** Active state */
  active?: boolean;
}

export interface SidebarLayoutProps {
  /** Sidebar navigation items */
  items: SidebarItem[];
  /** Active item key */
  activeKey?: string;
  /** Item click handler */
  onItemClick?: (key: string) => void;
  /** Sidebar header content */
  header?: React.ReactNode;
  /** Sidebar footer content */
  footer?: React.ReactNode;
  /** Main content area */
  children: React.ReactNode;
  /** Sidebar width */
  sidebarWidth?: string;
  /** Collapsible sidebar */
  collapsible?: boolean;
  /** Default collapsed state */
  defaultCollapsed?: boolean;
  /** Additional CSS class */
  className?: string;
}

// ============================================================
// CommandPalette Types
// ============================================================

export interface CommandItem {
  /** Unique id */
  id: string;
  /** Display label */
  label: string;
  /** Description text */
  description?: string;
  /** Icon element */
  icon?: React.ReactNode;
  /** Keyboard shortcut display */
  shortcut?: string[];
  /** Category/group */
  group?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Action handler */
  onSelect: () => void;
}

export interface CommandPaletteProps {
  /** Available commands */
  commands: CommandItem[];
  /** Placeholder text */
  placeholder?: string;
  /** Empty state message */
  emptyMessage?: string;
  /** Group title for uncategorized items */
  defaultGroup?: string;
  /** Hotkey to toggle (keyboard shortcut) */
  hotkey?: string;
  /** Controlled open state */
  open?: boolean;
  /** Open state change handler */
  onOpenChange?: (open: boolean) => void;
}

// ============================================================
// EmptyState Types
// ============================================================

export interface EmptyStateProps {
  /** Icon element */
  icon?: React.ReactNode;
  /** Title text */
  title: string;
  /** Description text */
  description?: string;
  /** Primary action button text */
  actionLabel?: string;
  /** Primary action handler */
  onAction?: () => void;
  /** Secondary action button text */
  secondaryActionLabel?: string;
  /** Secondary action handler */
  onSecondaryAction?: () => void;
  /** Illustration image URL */
  illustration?: string;
  /** Additional CSS class */
  className?: string;
}

// ============================================================
// ErrorBoundary Types
// ============================================================

export interface ErrorBoundaryProps {
  /** Fallback UI renderer */
  fallback?: (error: Error, reset: () => void) => React.ReactNode;
  /** Error handler callback */
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  /** Child content */
  children: React.ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

// ============================================================
// ConfirmDialog Types
// ============================================================

export type ConfirmVariant = "default" | "danger" | "warning";

export interface ConfirmDialogProps {
  /** Dialog open state */
  open: boolean;
  /** Open state change handler */
  onOpenChange: (open: boolean) => void;
  /** Dialog title */
  title: string;
  /** Dialog description */
  description?: string;
  /** Confirm button text */
  confirmText?: string;
  /** Cancel button text */
  cancelText?: string;
  /** Confirm handler */
  onConfirm: () => void | Promise<void>;
  /** Cancel handler */
  onCancel?: () => void;
  /** Dialog variant */
  variant?: ConfirmVariant;
  /** Loading state */
  loading?: boolean;
  /** Icon element */
  icon?: React.ReactNode;
}

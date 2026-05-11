import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { cn } from "../../lib/utils";
import type {
  DataTableProps,
  SortConfig,
  SortDirection,
  PaginationState,
  RowSelectionState,
  ColumnDef,
} from "../../types";

// ============================================================
// Sub-components
// ============================================================

function TableHeader<T>({
  columns,
  sortConfig,
  selectable,
  allSelected,
  indeterminate,
  onSort,
  onSelectAll,
}: {
  columns: ColumnDef<T>[];
  sortConfig: SortConfig<T> | null;
  selectable: boolean;
  allSelected: boolean;
  indeterminate: boolean;
  onSort: (key: string) => void;
  onSelectAll: () => void;
}) {
  return (
    <thead>
      <tr className="border-b border-[var(--bui-border)] bg-[var(--bui-bg-secondary)]">
        {selectable && (
          <th className="w-12 px-4 py-3">
            <input
              type="checkbox"
              checked={allSelected}
              ref={(el) => {
                if (el) el.indeterminate = indeterminate;
              }}
              onChange={onSelectAll}
              className="h-4 w-4 rounded border-[var(--bui-border)] cursor-pointer accent-[var(--bui-primary)]"
              aria-label="Select all rows"
            />
          </th>
        )}
        {columns.map((col) => (
          <th
            key={col.key}
            className={cn(
              "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--bui-text-secondary)]",
              col.align === "center" && "text-center",
              col.align === "right" && "text-right",
              col.sortable && "cursor-pointer select-none hover:text-[var(--bui-text)]"
            )}
            style={{ width: col.width, minWidth: col.minWidth }}
            onClick={() => col.sortable && onSort(col.key)}
          >
            <span className="inline-flex items-center gap-1">
              {col.headerCell ? col.headerCell() : col.header}
              {col.sortable && (
                <span className="inline-flex flex-col ml-1">
                  <span
                    className={cn(
                      "text-[10px] leading-none transition-colors",
                      sortConfig?.key === col.key && sortConfig.direction === "asc"
                        ? "text-[var(--bui-primary)]"
                        : "text-[var(--bui-text-tertiary)]"
                    )}
                  >
                    ▲
                  </span>
                  <span
                    className={cn(
                      "text-[10px] leading-none transition-colors -mt-0.5",
                      sortConfig?.key === col.key && sortConfig.direction === "desc"
                        ? "text-[var(--bui-primary)]"
                        : "text-[var(--bui-text-tertiary)]"
                    )}
                  >
                    ▼
                  </span>
                </span>
              )}
            </span>
          </th>
        ))}
      </tr>
    </thead>
  );
}

function TableRow<T>({
  row,
  index,
  columns,
  rowKey,
  selectable,
  selected,
  compact,
  striped,
  hoverable,
  rowClassName,
  onRowClick,
  onSelect,
}: {
  row: T;
  index: number;
  columns: ColumnDef<T>[];
  rowKey: string;
  selectable: boolean;
  selected: boolean;
  compact: boolean;
  striped: boolean;
  hoverable: boolean;
  rowClassName?: (row: T, index: number) => string;
  onRowClick?: (row: T, index: number) => void;
  onSelect: (key: string) => void;
}) {
  const handleClick = useCallback(() => {
    onRowClick?.(row, index);
  }, [row, index, onRowClick]);

  return (
    <tr
      className={cn(
        "border-b border-[var(--bui-border)] transition-colors",
        striped && index % 2 === 1 && "bg-[var(--bui-bg-secondary)]",
        hoverable && "hover:bg-[var(--bui-bg-hover)]",
        selected && "bg-[var(--bui-bg-selected)]",
        onRowClick && "cursor-pointer",
        rowClassName?.(row, index)
      )}
      onClick={handleClick}
    >
      {selectable && (
        <td className="w-12 px-4 py-3" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onSelect(rowKey)}
            className="h-4 w-4 rounded border-[var(--bui-border)] cursor-pointer accent-[var(--bui-primary)]"
            aria-label={`Select row ${index + 1}`}
          />
        </td>
      )}
      {columns.map((col) => (
        <td
          key={col.key}
          className={cn(
            "px-4 text-sm text-[var(--bui-text)]",
            compact ? "py-2" : "py-3",
            col.align === "center" && "text-center",
            col.align === "right" && "text-right"
          )}
        >
          {col.cell
            ? col.cell(row[col.key as keyof T], row, index)
            : String(row[col.key as keyof T] ?? "")}
        </td>
      ))}
    </tr>
  );
}

function Pagination({
  pagination,
  pageSizeOptions,
  onPageChange,
}: {
  pagination: PaginationState;
  pageSizeOptions: number[];
  onPageChange: (page: number, pageSize: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(pagination.total / pagination.pageSize));
  const { page, pageSize } = pagination;

  const canPrev = page > 1;
  const canNext = page < totalPages;

  const pages = useMemo(() => {
    const items: (number | "ellipsis")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) items.push(i);
    } else {
      items.push(1);
      if (page > 3) items.push("ellipsis");
      for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
        items.push(i);
      }
      if (page < totalPages - 2) items.push("ellipsis");
      items.push(totalPages);
    }
    return items;
  }, [page, totalPages]);

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--bui-border)] bg-[var(--bui-bg)]">
      <div className="flex items-center gap-2 text-sm text-[var(--bui-text-secondary)]">
        <span>Rows per page:</span>
        <select
          value={pageSize}
          onChange={(e) => onPageChange(1, Number(e.target.value))}
          className="h-8 rounded border border-[var(--bui-border)] bg-[var(--bui-bg)] px-2 text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--bui-primary)]"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <span className="ml-2">
          {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, pagination.total)} of {pagination.total}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <button
          disabled={!canPrev}
          onClick={() => onPageChange(page - 1, pageSize)}
          className="h-8 px-2 rounded text-sm border border-[var(--bui-border)] bg-[var(--bui-bg)] hover:bg-[var(--bui-bg-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ‹
        </button>
        {pages.map((p, i) =>
          p === "ellipsis" ? (
            <span key={`e${i}`} className="h-8 px-2 flex items-center text-sm text-[var(--bui-text-tertiary)]">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p, pageSize)}
              className={cn(
                "h-8 min-w-[2rem] px-2 rounded text-sm transition-colors",
                p === page
                  ? "bg-[var(--bui-primary)] text-[var(--bui-primary-foreground)]"
                  : "hover:bg-[var(--bui-bg-hover)] text-[var(--bui-text)]"
              )}
            >
              {p}
            </button>
          )
        )}
        <button
          disabled={!canNext}
          onClick={() => onPageChange(page + 1, pageSize)}
          className="h-8 px-2 rounded text-sm border border-[var(--bui-border)] bg-[var(--bui-bg)] hover:bg-[var(--bui-bg-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ›
        </button>
      </div>
    </div>
  );
}

function LoadingSkeleton({ columns, rows = 5 }: { columns: ColumnDef<Record<string, unknown>>[]; rows?: number }) {
  return (
    <tbody>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="border-b border-[var(--bui-border)]">
          {columns.map((col) => (
            <td key={col.key} className="px-4 py-3">
              <div className="bui-skeleton h-4 w-3/4" />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

// ============================================================
// Main DataTable Component
// ============================================================

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey = "id" as keyof T & string,
  selectable = false,
  sortable = false,
  paginated = false,
  defaultPageSize = 10,
  pageSizeOptions = [5, 10, 20, 50],
  loading = false,
  emptyMessage = "No data available",
  onRowClick,
  onSelectionChange,
  onSortChange,
  onPageChange,
  rowClassName,
  compact = false,
  striped = false,
  hoverable = true,
  bordered = true,
  className,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<SortConfig<T> | null>(null);
  const [selection, setSelection] = useState<RowSelectionState>({
    selectedKeys: new Set(),
    isAllSelected: false,
    isIndeterminate: false,
  });
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    pageSize: defaultPageSize,
    total: data.length,
  });

  // Reset page when data changes
  useEffect(() => {
    setPagination((prev) => ({ ...prev, total: data.length, page: 1 }));
  }, [data.length]);

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortConfig || !sortable) return data;
    const { key, direction } = sortConfig;
    return [...data].sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];
      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      let cmp = 0;
      if (typeof aVal === "number" && typeof bVal === "number") {
        cmp = aVal - bVal;
      } else {
        cmp = String(aVal).localeCompare(String(bVal));
      }
      return direction === "desc" ? -cmp : cmp;
    });
  }, [data, sortConfig, sortable]);

  // Paginate data
  const displayData = useMemo(() => {
    if (!paginated) return sortedData;
    const start = (pagination.page - 1) * pagination.pageSize;
    return sortedData.slice(start, start + pagination.pageSize);
  }, [sortedData, paginated, pagination.page, pagination.pageSize]);

  // Sort handler
  const handleSort = useCallback(
    (key: string) => {
      setSortConfig((prev) => {
        let direction: SortDirection = "asc";
        if (prev?.key === key) {
          if (prev.direction === "asc") direction = "desc";
          else if (prev.direction === "desc") direction = null;
        }
        const newConfig = direction ? { key: key as keyof T & string, direction } : null;
        onSortChange?.(newConfig!);
        return newConfig;
      });
    },
    [onSortChange]
  );

  // Selection handlers
  const handleSelectRow = useCallback(
    (key: string) => {
      setSelection((prev) => {
        const newKeys = new Set(prev.selectedKeys);
        if (newKeys.has(key)) newKeys.delete(key);
        else newKeys.add(key);
        const isAllSelected = data.length > 0 && newKeys.size === data.length;
        const isIndeterminate = newKeys.size > 0 && !isAllSelected;
        const selectedRows = data.filter((row) => newKeys.has(String(row[rowKey])));
        onSelectionChange?.(newKeys, selectedRows);
        return { selectedKeys: newKeys, isAllSelected, isIndeterminate };
      });
    },
    [data, rowKey, onSelectionChange]
  );

  const handleSelectAll = useCallback(() => {
    setSelection((prev) => {
      const isAllSelected = !prev.isAllSelected;
      const newKeys: Set<string> = isAllSelected
        ? new Set(data.map((row) => String(row[rowKey])))
        : new Set<string>();
      const selectedRows = isAllSelected ? data : [];
      onSelectionChange?.(newKeys, selectedRows);
      return {
        selectedKeys: newKeys,
        isAllSelected,
        isIndeterminate: false,
      };
    });
  }, [data, rowKey, onSelectionChange]);

  // Page change handler
  const handlePageChange = useCallback(
    (page: number, pageSize: number) => {
      setPagination((prev) => ({ ...prev, page, pageSize }));
      onPageChange?.(page, pageSize);
    },
    [onPageChange]
  );

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--bui-radius-lg)] bg-[var(--bui-bg)]",
        bordered && "border border-[var(--bui-border)]",
        className
      )}
    >
      <div className="overflow-x-auto bui-scrollbar">
        <table className="w-full border-collapse">
          <TableHeader
            columns={columns}
            sortConfig={sortConfig}
            selectable={selectable}
            allSelected={selection.isAllSelected}
            indeterminate={selection.isIndeterminate}
            onSort={handleSort}
            onSelectAll={handleSelectAll}
          />
          {loading ? (
            <LoadingSkeleton columns={columns as unknown as ColumnDef<Record<string, unknown>>[]} />
          ) : displayData.length === 0 ? (
            <tbody>
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="px-4 py-12 text-center text-sm text-[var(--bui-text-tertiary)]"
                >
                  {emptyMessage}
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {displayData.map((row, index) => (
                <TableRow
                  key={String(row[rowKey]) ?? index}
                  row={row}
                  index={index}
                  columns={columns}
                  rowKey={String(row[rowKey])}
                  selectable={selectable}
                  selected={selection.selectedKeys.has(String(row[rowKey]))}
                  compact={compact}
                  striped={striped}
                  hoverable={hoverable}
                  rowClassName={rowClassName}
                  onRowClick={onRowClick}
                  onSelect={handleSelectRow}
                />
              ))}
            </tbody>
          )}
        </table>
      </div>
      {paginated && data.length > 0 && (
        <Pagination
          pagination={pagination}
          pageSizeOptions={pageSizeOptions}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}

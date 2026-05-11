import React, { useState, useCallback, useMemo } from "react";
import { cn, uid } from "../../lib/utils";
import type { FilterBarProps, FilterCondition, FilterOperator, FieldType, FieldOption } from "../../types";

const OPERATOR_LABELS: Record<FilterOperator, string> = {
  eq: "equals",
  neq: "not equals",
  contains: "contains",
  notContains: "not contains",
  startsWith: "starts with",
  endsWith: "ends with",
  gt: "greater than",
  gte: "greater or equal",
  lt: "less than",
  lte: "less or equal",
  in: "in",
  notIn: "not in",
  between: "between",
  isEmpty: "is empty",
  isNotEmpty: "is not empty",
};

const OPERATORS_BY_TYPE: Record<FieldType, FilterOperator[]> = {
  text: ["eq", "neq", "contains", "notContains", "startsWith", "endsWith", "isEmpty", "isNotEmpty"],
  textarea: ["eq", "neq", "contains", "notContains", "isEmpty", "isNotEmpty"],
  number: ["eq", "neq", "gt", "gte", "lt", "lte", "between", "isEmpty", "isNotEmpty"],
  select: ["eq", "neq", "in", "notIn", "isEmpty", "isNotEmpty"],
  multiselect: ["in", "notIn", "isEmpty", "isNotEmpty"],
  checkbox: ["eq", "isEmpty", "isNotEmpty"],
  switch: ["eq", "isEmpty", "isNotEmpty"],
  radio: ["eq", "neq", "in", "notIn", "isEmpty", "isNotEmpty"],
  date: ["eq", "neq", "gt", "gte", "lt", "lte", "between", "isEmpty", "isNotEmpty"],
  time: ["eq", "neq", "gt", "gte", "lt", "lte", "between", "isEmpty", "isNotEmpty"],
  datetime: ["eq", "neq", "gt", "gte", "lt", "lte", "between", "isEmpty", "isNotEmpty"],
  email: ["eq", "neq", "contains", "notContains", "isEmpty", "isNotEmpty"],
  password: ["eq", "neq", "isEmpty", "isNotEmpty"],
  url: ["eq", "neq", "contains", "notContains", "isEmpty", "isNotEmpty"],
  color: ["eq", "neq", "isEmpty", "isNotEmpty"],
  file: ["isEmpty", "isNotEmpty"],
  group: ["isEmpty", "isNotEmpty"],
};

function FilterChip({
  filter,
  fields,
  onUpdate,
  onRemove,
}: {
  filter: FilterCondition;
  fields: FilterBarProps["fields"];
  onUpdate: (id: string, updates: Partial<FilterCondition>) => void;
  onRemove: (id: string) => void;
}) {
  const noValueOperators: FilterOperator[] = ["isEmpty", "isNotEmpty"];
  const needsValue = !noValueOperators.includes(filter.operator);

  return (
    <div className="inline-flex items-center gap-1.5 rounded-[var(--bui-radius-md)] border border-[var(--bui-border)] bg-[var(--bui-bg)] px-3 py-1.5 bui-animate-scale-in">
      <span className="text-sm font-medium text-[var(--bui-text)]">{filter.label}</span>
      <select
        value={filter.operator}
        onChange={(e) => onUpdate(filter.id, { operator: e.target.value as FilterOperator })}
        className="h-7 rounded border border-[var(--bui-border)] bg-[var(--bui-bg)] px-2 text-xs text-[var(--bui-text)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[var(--bui-primary)]"
      >
        {OPERATORS_BY_TYPE[filter.type]?.map((op) => (
          <option key={op} value={op}>
            {OPERATOR_LABELS[op]}
          </option>
        ))}
      </select>
      {needsValue && (
        <>
          {filter.type === "select" || filter.type === "multiselect" ? (
            <select
              value={String(filter.value ?? "")}
              onChange={(e) => onUpdate(filter.id, { value: e.target.value })}
              className="h-7 rounded border border-[var(--bui-border)] bg-[var(--bui-bg)] px-2 text-xs text-[var(--bui-text)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[var(--bui-primary)]"
            >
              <option value="">Select...</option>
              {fields
                .find((f) => f.key === filter.field)
                ?.options?.map((opt) => (
                  <option key={String(opt.value)} value={String(opt.value)}>
                    {opt.label}
                  </option>
                ))}
            </select>
          ) : filter.operator === "between" ? (
            <div className="flex items-center gap-1">
              <input
                type={filter.type === "number" || filter.type === "date" ? filter.type : "text"}
                value={String((filter.value as string[])?.[0] ?? "")}
                onChange={(e) =>
                  onUpdate(filter.id, { value: [e.target.value, (filter.value as string[])?.[1] ?? ""] })
                }
                className="h-7 w-24 rounded border border-[var(--bui-border)] bg-[var(--bui-bg)] px-2 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--bui-primary)]"
                placeholder="From"
              />
              <span className="text-xs text-[var(--bui-text-tertiary)]">–</span>
              <input
                type={filter.type === "number" || filter.type === "date" ? filter.type : "text"}
                value={String((filter.value as string[])?.[1] ?? "")}
                onChange={(e) =>
                  onUpdate(filter.id, { value: [(filter.value as string[])?.[0] ?? "", e.target.value] })
                }
                className="h-7 w-24 rounded border border-[var(--bui-border)] bg-[var(--bui-bg)] px-2 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--bui-primary)]"
                placeholder="To"
              />
            </div>
          ) : (
            <input
              type={filter.type === "number" || filter.type === "date" ? filter.type : "text"}
              value={String(filter.value ?? "")}
              onChange={(e) => onUpdate(filter.id, { value: e.target.value })}
              className="h-7 w-32 rounded border border-[var(--bui-border)] bg-[var(--bui-bg)] px-2 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--bui-primary)]"
              placeholder="Value"
            />
          )}
        </>
      )}
      <button
        type="button"
        onClick={() => onRemove(filter.id)}
        className="ml-1 flex h-5 w-5 items-center justify-center rounded-full text-[var(--bui-text-tertiary)] hover:bg-[var(--bui-bg-tertiary)] hover:text-[var(--bui-text)] transition-colors"
        aria-label="Remove filter"
      >
        ×
      </button>
    </div>
  );
}

export function FilterBar({
  fields,
  filters: controlledFilters,
  onFilterChange,
  maxFilters = 10,
  placeholder = "Add filter...",
  className,
}: FilterBarProps) {
  const [internalFilters, setInternalFilters] = useState<FilterCondition[]>([]);
  const [showFieldPicker, setShowFieldPicker] = useState(false);

  const filters = controlledFilters ?? internalFilters;
  const setFilters = controlledFilters
    ? (newFilters: FilterCondition[]) => onFilterChange?.(newFilters)
    : setInternalFilters;

  const availableFields = useMemo(() => {
    const usedKeys = new Set(filters.map((f) => f.field));
    return fields.filter((f) => !usedKeys.has(f.key));
  }, [fields, filters]);

  const addFilter = useCallback(
    (fieldKey: string) => {
      const field = fields.find((f) => f.key === fieldKey);
      if (!field) return;
      const newFilter: FilterCondition = {
        id: uid(),
        field: fieldKey,
        label: field.label,
        operator: OPERATORS_BY_TYPE[field.type]?.[0] ?? "eq",
        value: "",
        type: field.type,
      };
      setFilters([...filters, newFilter]);
      setShowFieldPicker(false);
    },
    [fields, filters, setFilters]
  );

  const updateFilter = useCallback(
    (id: string, updates: Partial<FilterCondition>) => {
      setFilters(filters.map((f) => (f.id === id ? { ...f, ...updates } : f)));
    },
    [filters, setFilters]
  );

  const removeFilter = useCallback(
    (id: string) => {
      setFilters(filters.filter((f) => f.id !== id));
    },
    [filters, setFilters]
  );

  const clearAll = useCallback(() => {
    setFilters([]);
  }, [setFilters]);

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {/* Active filters */}
      {filters.map((filter) => (
        <FilterChip
          key={filter.id}
          filter={filter}
          fields={fields}
          onUpdate={updateFilter}
          onRemove={removeFilter}
        />
      ))}

      {/* Add filter button */}
      {availableFields.length > 0 && filters.length < maxFilters && (
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowFieldPicker(!showFieldPicker)}
            className="inline-flex items-center gap-1.5 rounded-[var(--bui-radius-md)] border border-dashed border-[var(--bui-border)] px-3 py-1.5 text-sm text-[var(--bui-text-secondary)] hover:border-[var(--bui-primary)] hover:text-[var(--bui-primary)] transition-colors"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            {placeholder}
          </button>
          {showFieldPicker && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowFieldPicker(false)} />
              <div className="absolute z-50 mt-1 w-48 rounded-[var(--bui-radius-md)] border border-[var(--bui-border)] bg-[var(--bui-bg)] shadow-[var(--bui-shadow-lg)] py-1 bui-animate-scale-in">
                {availableFields.map((field) => (
                  <button
                    key={field.key}
                    type="button"
                    onClick={() => addFilter(field.key)}
                    className="w-full px-3 py-1.5 text-left text-sm text-[var(--bui-text)] hover:bg-[var(--bui-bg-hover)] transition-colors"
                  >
                    {field.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Clear all */}
      {filters.length > 0 && (
        <button
          type="button"
          onClick={clearAll}
          className="text-xs text-[var(--bui-text-tertiary)] hover:text-[var(--bui-danger)] transition-colors"
        >
          Clear all
        </button>
      )}
    </div>
  );
}

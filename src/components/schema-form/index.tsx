import React, { useState, useCallback, useMemo, useEffect } from "react";
import { cn, uid } from "../../lib/utils";
import type { SchemaFormProps, SchemaField, FormErrors, FieldType, FieldOption } from "../../types";

// ============================================================
// Field Renderer
// ============================================================

function FieldRenderer({
  field,
  value,
  error,
  onChange,
  onBlur,
}: {
  field: SchemaField;
  value: unknown;
  error?: string;
  onChange: (name: string, value: unknown) => void;
  onBlur: (name: string) => void;
}) {
  const baseClass = cn(
    "w-full rounded-[var(--bui-radius)] border bg-[var(--bui-bg)] px-3 text-sm text-[var(--bui-text)] transition-colors",
    "focus:outline-none focus:ring-2 focus:ring-[var(--bui-primary)] focus:border-transparent",
    error
      ? "border-[var(--bui-danger)]"
      : "border-[var(--bui-border)] hover:border-[var(--bui-border-hover)]",
    field.disabled && "opacity-50 cursor-not-allowed bg-[var(--bui-bg-tertiary)]"
  );

  const sharedProps = {
    id: field.name,
    name: field.name,
    disabled: field.disabled,
    readOnly: field.readOnly,
    placeholder: field.placeholder,
    className: baseClass,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      onChange(field.name, e.target.value);
    },
    onBlur: () => onBlur(field.name),
  };

  switch (field.type) {
    case "textarea":
      return (
        <textarea
          {...sharedProps}
          value={String(value ?? "")}
          rows={3}
          className={cn(baseClass, "resize-y min-h-[80px]")}
        />
      );
    case "select":
      return (
        <select {...sharedProps} value={String(value ?? "")} className={cn(baseClass, "cursor-pointer")}>
          <option value="">{field.placeholder || "Select..."}</option>
          {field.options?.map((opt) => (
            <option key={String(opt.value)} value={String(opt.value)} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      );
    case "multiselect":
      return (
        <MultiSelect
          field={field}
          value={value as string[]}
          onChange={onChange}
          error={error}
        />
      );
    case "checkbox":
      return (
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => onChange(field.name, e.target.checked)}
            disabled={field.disabled}
            className="h-4 w-4 rounded border-[var(--bui-border)] accent-[var(--bui-primary)]"
          />
          <span className="text-sm text-[var(--bui-text)]">{field.placeholder || field.label}</span>
        </label>
      );
    case "switch":
      return (
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <button
            type="button"
            role="switch"
            aria-checked={Boolean(value)}
            onClick={() => onChange(field.name, !value)}
            disabled={field.disabled}
            className={cn(
              "relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors",
              value ? "bg-[var(--bui-primary)]" : "bg-[var(--bui-border)]",
              field.disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <span
              className={cn(
                "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                value ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
          <span className="text-sm text-[var(--bui-text)]">{field.placeholder || field.label}</span>
        </label>
      );
    case "radio":
      return (
        <div className="flex flex-wrap gap-3">
          {field.options?.map((opt) => (
            <label key={String(opt.value)} className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                name={field.name}
                value={String(opt.value)}
                checked={String(value) === String(opt.value)}
                onChange={() => onChange(field.name, opt.value)}
                disabled={field.disabled || opt.disabled}
                className="accent-[var(--bui-primary)]"
              />
              <span className="text-sm text-[var(--bui-text)]">{opt.label}</span>
            </label>
          ))}
        </div>
      );
    case "number":
      return (
        <input
          type="number"
          {...sharedProps}
          value={value !== undefined && value !== null ? String(value) : ""}
          min={field.validation?.min}
          max={field.validation?.max}
          onChange={(e) => onChange(field.name, e.target.value === "" ? "" : Number(e.target.value))}
        />
      );
    case "date":
      return <input type="date" {...sharedProps} value={String(value ?? "")} />;
    case "time":
      return <input type="time" {...sharedProps} value={String(value ?? "")} />;
    case "datetime":
      return <input type="datetime-local" {...sharedProps} value={String(value ?? "")} />;
    case "email":
      return <input type="email" {...sharedProps} value={String(value ?? "")} />;
    case "password":
      return <input type="password" {...sharedProps} value={String(value ?? "")} />;
    case "url":
      return <input type="url" {...sharedProps} value={String(value ?? "")} />;
    case "color":
      return (
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={String(value ?? "#000000")}
            onChange={(e) => onChange(field.name, e.target.value)}
            disabled={field.disabled}
            className="h-9 w-14 cursor-pointer rounded border border-[var(--bui-border)]"
          />
          <input
            type="text"
            value={String(value ?? "")}
            onChange={(e) => onChange(field.name, e.target.value)}
            className={cn(baseClass, "flex-1")}
            placeholder="#000000"
          />
        </div>
      );
    case "file":
      return (
        <input
          type="file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            onChange(field.name, file || null);
          }}
          disabled={field.disabled}
          className="text-sm text-[var(--bui-text)] file:mr-4 file:py-2 file:px-4 file:rounded-[var(--bui-radius)] file:border-0 file:text-sm file:font-medium file:bg-[var(--bui-primary)] file:text-[var(--bui-primary-foreground)] hover:file:bg-[var(--bui-primary-hover)]"
        />
      );
    default:
      return <input type="text" {...sharedProps} value={String(value ?? "")} />;
  }
}

// ============================================================
// MultiSelect Component
// ============================================================

function MultiSelect({
  field,
  value = [],
  onChange,
  error,
}: {
  field: SchemaField;
  value: string[];
  onChange: (name: string, value: unknown) => void;
  error?: string;
}) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const filteredOptions = useMemo(() => {
    if (!search) return field.options || [];
    return (field.options || []).filter((opt) =>
      opt.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [field.options, search]);

  const selectedLabels = useMemo(() => {
    return (field.options || [])
      .filter((opt) => value.includes(String(opt.value)))
      .map((opt) => opt.label);
  }, [field.options, value]);

  const toggleOption = (optValue: string) => {
    const newValue = value.includes(optValue)
      ? value.filter((v) => v !== optValue)
      : [...value, optValue];
    onChange(field.name, newValue);
  };

  return (
    <div className="relative">
      <div
        className={cn(
          "w-full min-h-[38px] rounded-[var(--bui-radius)] border bg-[var(--bui-bg)] px-3 py-1.5 text-sm transition-colors cursor-pointer",
          error ? "border-[var(--bui-danger)]" : "border-[var(--bui-border)] hover:border-[var(--bui-border-hover)]",
          "focus-within:ring-2 focus-within:ring-[var(--bui-primary)] focus-within:border-transparent"
        )}
        onClick={() => !field.disabled && setOpen(!open)}
      >
        {selectedLabels.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {selectedLabels.map((label) => (
              <span
                key={label}
                className="inline-flex items-center gap-1 rounded bg-[var(--bui-primary)] bg-opacity-10 px-2 py-0.5 text-xs font-medium text-[var(--bui-primary)]"
              >
                {label}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const opt = field.options?.find((o) => o.label === label);
                    if (opt) toggleOption(String(opt.value));
                  }}
                  className="hover:text-[var(--bui-primary-hover)]"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        ) : (
          <span className="text-[var(--bui-text-tertiary)]">{field.placeholder || "Select..."}</span>
        )}
      </div>
      {open && !field.disabled && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute z-50 mt-1 w-full rounded-[var(--bui-radius-md)] border border-[var(--bui-border)] bg-[var(--bui-bg)] shadow-[var(--bui-shadow-lg)] bui-animate-scale-in">
            <div className="p-2 border-b border-[var(--bui-border)]">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full rounded border-0 bg-transparent px-2 py-1 text-sm outline-none placeholder:text-[var(--bui-text-tertiary)]"
                autoFocus
              />
            </div>
            <div className="max-h-48 overflow-y-auto bui-scrollbar p-1">
              {filteredOptions.length === 0 ? (
                <div className="px-2 py-3 text-center text-sm text-[var(--bui-text-tertiary)]">
                  No options found
                </div>
              ) : (
                filteredOptions.map((opt) => (
                  <label
                    key={String(opt.value)}
                    className={cn(
                      "flex items-center gap-2 rounded px-2 py-1.5 text-sm cursor-pointer transition-colors",
                      value.includes(String(opt.value))
                        ? "bg-[var(--bui-bg-selected)] text-[var(--bui-primary)]"
                        : "text-[var(--bui-text)] hover:bg-[var(--bui-bg-hover)]"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={value.includes(String(opt.value))}
                      onChange={() => toggleOption(String(opt.value))}
                      className="h-3.5 w-3.5 rounded accent-[var(--bui-primary)]"
                    />
                    {opt.label}
                  </label>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================
// Validation
// ============================================================

function validateField(field: SchemaField, value: unknown, allValues: Record<string, unknown>): string | null {
  const v = field.validation;
  if (!v) return null;

  if (v.required && (value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0))) {
    return v.message || `${field.label} is required`;
  }

  if (value === undefined || value === null || value === "") return null;

  if (typeof value === "string") {
    if (v.min !== undefined && value.length < v.min) {
      return v.message || `${field.label} must be at least ${v.min} characters`;
    }
    if (v.max !== undefined && value.length > v.max) {
      return v.message || `${field.label} must be at most ${v.max} characters`;
    }
    if (v.pattern && !v.pattern.test(value)) {
      return v.patternMessage || v.message || `${field.label} format is invalid`;
    }
  }

  if (typeof value === "number") {
    if (v.min !== undefined && value < v.min) {
      return v.message || `${field.label} must be at least ${v.min}`;
    }
    if (v.max !== undefined && value > v.max) {
      return v.message || `${field.label} must be at most ${v.max}`;
    }
  }

  if (v.validator) {
    const result = v.validator(value, allValues);
    if (result !== true) return result;
  }

  return null;
}

// ============================================================
// Main SchemaForm Component
// ============================================================

export function SchemaForm({
  schema,
  onSubmit,
  defaultValues = {},
  submitText = "Submit",
  showCancel = false,
  cancelText = "Cancel",
  onCancel,
  loading = false,
  layout = "vertical",
  labelWidth = "120px",
  columns = 1,
  className,
}: SchemaFormProps) {
  const [values, setValues] = useState<Record<string, unknown>>(() => {
    const initial: Record<string, unknown> = {};
    const setDefault = (fields: SchemaField[]) => {
      for (const f of fields) {
        if (f.defaultValue !== undefined) initial[f.name] = f.defaultValue;
        else if (f.type === "checkbox" || f.type === "switch") initial[f.name] = false;
        else if (f.type === "multiselect") initial[f.name] = [];
        else initial[f.name] = "";
        if (f.fields) setDefault(f.fields);
      }
    };
    setDefault(schema);
    return { ...initial, ...defaultValues };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState(false);

  const handleChange = useCallback((name: string, value: unknown) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    setErrors((prev) => {
      if (prev[name]) {
        const next = { ...prev };
        delete next[name];
        return next;
      }
      return prev;
    });
  }, []);

  const handleBlur = useCallback((name: string) => {
    setTouched((prev) => new Set(prev).add(name));
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitting(true);

      // Validate all fields
      const newErrors: FormErrors = {};
      const validateFields = (fields: SchemaField[]) => {
        for (const f of fields) {
          const error = validateField(f, values[f.name], values);
          if (error) newErrors[f.name] = error;
          if (f.fields) validateFields(f.fields);
        }
      };
      validateFields(schema);

      setErrors(newErrors);
      setTouched(new Set(schema.map((f) => f.name)));

      if (Object.keys(newErrors).length === 0) {
        try {
          await onSubmit(values);
        } catch {
          // Let the parent handle errors
        }
      }

      setSubmitting(false);
    },
    [schema, values, onSubmit]
  );

  const gridCols: Record<number, string> = {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
  };

  const visibleSchema = useMemo(
    () => schema.filter((f) => !f.visibleWhen || f.visibleWhen(values)),
    [schema, values]
  );

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
      <div className={cn("grid gap-4", gridCols[columns])}>
        {visibleSchema.map((field) => {
          const isGroup = field.type === "group";
          const error = touched.has(field.name) ? errors[field.name] : undefined;
          const isHorizontal = layout === "horizontal" && !isGroup;

          return (
            <div
              key={field.name}
              className={cn(
                field.span && field.span < columns && `col-span-${field.span}`,
                isGroup && "col-span-full"
              )}
            >
              {isGroup ? (
                <fieldset className="space-y-3 rounded-[var(--bui-radius-md)] border border-[var(--bui-border)] p-4">
                  <legend className="px-2 text-sm font-medium text-[var(--bui-text)]">{field.label}</legend>
                  {field.fields?.map((subField) => {
                    const subError = touched.has(subField.name) ? errors[subField.name] : undefined;
                    return (
                      <div key={subField.name}>
                        {layout !== "inline" && (
                          <label
                            htmlFor={subField.name}
                            className="mb-1.5 block text-sm font-medium text-[var(--bui-text)]"
                          >
                            {subField.label}
                            {subField.validation?.required && (
                              <span className="ml-0.5 text-[var(--bui-danger)]">*</span>
                            )}
                          </label>
                        )}
                        <FieldRenderer
                          field={subField}
                          value={values[subField.name]}
                          error={subError}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />
                        {subError && <p className="mt-1 text-xs text-[var(--bui-danger)]">{subError}</p>}
                        {subField.helpText && !subError && (
                          <p className="mt-1 text-xs text-[var(--bui-text-tertiary)]">{subField.helpText}</p>
                        )}
                      </div>
                    );
                  })}
                </fieldset>
              ) : (
                <>
                  {layout !== "inline" && (
                    <label
                      htmlFor={field.name}
                      className={cn(
                        "mb-1.5 block text-sm font-medium text-[var(--bui-text)]",
                        isHorizontal && "flex items-center"
                      )}
                      style={isHorizontal ? { width: labelWidth, flexShrink: 0 } : undefined}
                    >
                      {field.label}
                      {field.validation?.required && (
                        <span className="ml-0.5 text-[var(--bui-danger)]">*</span>
                      )}
                    </label>
                  )}
                  <FieldRenderer
                    field={field}
                    value={values[field.name]}
                    error={error}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {error && <p className="mt-1 text-xs text-[var(--bui-danger)]">{error}</p>}
                  {field.helpText && !error && (
                    <p className="mt-1 text-xs text-[var(--bui-text-tertiary)]">{field.helpText}</p>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className={cn("flex gap-3 pt-2", layout === "inline" && "ml-[var(--label-width)]")}>
        <button
          type="submit"
          disabled={loading || submitting}
          className={cn(
            "inline-flex items-center justify-center rounded-[var(--bui-radius)] px-4 py-2 text-sm font-medium transition-colors",
            "bg-[var(--bui-primary)] text-[var(--bui-primary-foreground)] hover:bg-[var(--bui-primary-hover)]",
            "focus:outline-none focus:ring-2 focus:ring-[var(--bui-primary)] focus:ring-offset-2",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          {loading || submitting ? (
            <>
              <svg className="mr-2 h-4 w-4 bui-animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing...
            </>
          ) : (
            submitText
          )}
        </button>
        {showCancel && (
          <button
            type="button"
            onClick={onCancel}
            className={cn(
              "inline-flex items-center justify-center rounded-[var(--bui-radius)] px-4 py-2 text-sm font-medium transition-colors",
              "border border-[var(--bui-border)] bg-[var(--bui-bg)] text-[var(--bui-text)] hover:bg-[var(--bui-bg-hover)]",
              "focus:outline-none focus:ring-2 focus:ring-[var(--bui-primary)] focus:ring-offset-2"
            )}
          >
            {cancelText}
          </button>
        )}
      </div>
    </form>
  );
}

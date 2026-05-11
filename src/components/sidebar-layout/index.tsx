import React, { useState, useCallback } from "react";
import { cn } from "../../lib/utils";
import type { SidebarLayoutProps, SidebarItem } from "../../types";

function SidebarNavItem({
  item,
  depth = 0,
  activeKey,
  onItemClick,
}: {
  item: SidebarItem;
  depth?: number;
  activeKey?: string;
  onItemClick?: (key: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isActive = activeKey === item.key;
  const hasChildren = item.children && item.children.length > 0;

  const handleClick = useCallback(() => {
    if (hasChildren) {
      setExpanded((prev) => !prev);
    }
    onItemClick?.(item.key);
  }, [hasChildren, item.key, onItemClick]);

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={item.disabled}
        className={cn(
          "flex w-full items-center gap-3 rounded-[var(--bui-radius)] px-3 py-2 text-sm transition-colors",
          isActive
            ? "bg-[var(--bui-primary)] bg-opacity-10 text-[var(--bui-primary)] font-medium"
            : "text-[var(--bui-text-secondary)] hover:bg-[var(--bui-bg-hover)] hover:text-[var(--bui-text)]",
          item.disabled && "opacity-40 cursor-not-allowed",
          depth > 0 && "pl-10"
        )}
        style={{ paddingLeft: depth > 0 ? `${depth * 16 + 12}px` : "12px" }}
      >
        {item.icon && <span className="h-4 w-4 shrink-0">{item.icon}</span>}
        <span className="flex-1 text-left truncate">{item.label}</span>
        {item.badge !== undefined && (
          <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[var(--bui-primary)] px-1.5 text-[10px] font-medium text-[var(--bui-primary-foreground)]">
            {item.badge}
          </span>
        )}
        {hasChildren && (
          <svg
            className={cn("h-4 w-4 shrink-0 transition-transform", expanded && "rotate-90")}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        )}
      </button>
      {hasChildren && expanded && (
        <div className="mt-0.5 space-y-0.5 bui-animate-slide-down">
          {item.children!.map((child) => (
            <SidebarNavItem
              key={child.key}
              item={child}
              depth={depth + 1}
              activeKey={activeKey}
              onItemClick={onItemClick}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function SidebarLayout({
  items,
  activeKey,
  onItemClick,
  header,
  footer,
  children,
  sidebarWidth = "260px",
  collapsible = false,
  defaultCollapsed = false,
  className,
}: SidebarLayoutProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  const toggleCollapse = useCallback(() => {
    if (collapsible) setCollapsed((prev) => !prev);
  }, [collapsible]);

  return (
    <div className={cn("flex h-screen overflow-hidden bg-[var(--bui-bg)]", className)}>
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col border-r border-[var(--bui-border)] bg-[var(--bui-bg)] transition-all duration-200",
          collapsed ? "w-16" : ""
        )}
        style={!collapsed ? { width: sidebarWidth } : undefined}
      >
        {/* Header */}
        {header && (
          <div className="flex h-14 items-center border-b border-[var(--bui-border)] px-4">
            {!collapsed && <div className="flex-1">{header}</div>}
            {collapsible && (
              <button
                type="button"
                onClick={toggleCollapse}
                className="flex h-8 w-8 items-center justify-center rounded-[var(--bui-radius)] hover:bg-[var(--bui-bg-hover)] transition-colors"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                <svg className="h-4 w-4 text-[var(--bui-text-secondary)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {collapsed ? (
                    <polyline points="9 18 15 12 9 6" />
                  ) : (
                    <polyline points="15 18 9 12 15 6" />
                  )}
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto bui-scrollbar p-2 space-y-0.5">
          {collapsed ? (
            <div className="flex flex-col items-center gap-1">
              {items.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onItemClick?.(item.key)}
                  disabled={item.disabled}
                  title={item.label}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-[var(--bui-radius)] transition-colors",
                    activeKey === item.key
                      ? "bg-[var(--bui-primary)] bg-opacity-10 text-[var(--bui-primary)]"
                      : "text-[var(--bui-text-secondary)] hover:bg-[var(--bui-bg-hover)]",
                    item.disabled && "opacity-40 cursor-not-allowed"
                  )}
                >
                  {item.icon || <span className="text-xs font-medium">{item.label[0]}</span>}
                </button>
              ))}
            </div>
          ) : (
            items.map((item) => (
              <SidebarNavItem
                key={item.key}
                item={item}
                activeKey={activeKey}
                onItemClick={onItemClick}
              />
            ))
          )}
        </nav>

        {/* Footer */}
        {footer && (
          <div className="border-t border-[var(--bui-border)] p-3">
            {!collapsed && footer}
          </div>
        )}
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bui-scrollbar">
        {children}
      </main>
    </div>
  );
}

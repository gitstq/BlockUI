import React, { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { cn } from "../../lib/utils";
import type { CommandPaletteProps, CommandItem } from "../../types";

function parseHotkey(hotkey: string): { key: string; ctrl: boolean; meta: boolean; shift: boolean; alt: boolean } {
  const parts = hotkey.toLowerCase().split("+");
  return {
    key: parts[parts.length - 1],
    ctrl: parts.includes("ctrl") || parts.includes("control"),
    meta: parts.includes("meta") || parts.includes("cmd") || parts.includes("command"),
    shift: parts.includes("shift"),
    alt: parts.includes("alt") || parts.includes("option"),
  };
}

export function CommandPalette({
  commands,
  placeholder = "Type a command or search...",
  emptyMessage = "No commands found",
  defaultGroup = "Commands",
  hotkey = "meta+k",
  open: controlledOpen,
  onOpenChange,
}: CommandPaletteProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const isOpen = controlledOpen ?? internalOpen;
  const setOpen = useCallback(
    (value: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(value);
      onOpenChange?.(value);
    },
    [controlledOpen, onOpenChange]
  );

  // Hotkey listener
  useEffect(() => {
    const parsed = parseHotkey(hotkey);
    const handler = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === parsed.key &&
        e.ctrlKey === parsed.ctrl &&
        e.metaKey === parsed.meta &&
        e.shiftKey === parsed.shift &&
        e.altKey === parsed.alt
      ) {
        e.preventDefault();
        setOpen(!isOpen);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [hotkey, isOpen, setOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSearch("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Filter and group commands
  const groupedCommands = useMemo(() => {
    const filtered = commands.filter((cmd) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        cmd.label.toLowerCase().includes(q) ||
        cmd.description?.toLowerCase().includes(q) ||
        cmd.group?.toLowerCase().includes(q)
      );
    });

    const groups: Record<string, CommandItem[]> = {};
    for (const cmd of filtered) {
      const group = cmd.group || defaultGroup;
      if (!groups[group]) groups[group] = [];
      groups[group].push(cmd);
    }
    return groups;
  }, [commands, search, defaultGroup]);

  const flatCommands = useMemo(
    () => Object.values(groupedCommands).flat(),
    [groupedCommands]
  );

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, flatCommands.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const cmd = flatCommands[selectedIndex];
        if (cmd && !cmd.disabled) {
          cmd.onSelect();
          setOpen(false);
        }
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    },
    [flatCommands, selectedIndex, setOpen]
  );

  // Scroll selected item into view
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const selected = list.querySelector(`[data-index="${selectedIndex}"]`);
    if (selected) {
      selected.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  let globalIndex = -1;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm bui-animate-fade-in" onClick={() => setOpen(false)} />

      {/* Dialog */}
      <div
        className="relative z-10 w-full max-w-lg rounded-[var(--bui-radius-xl)] border border-[var(--bui-border)] bg-[var(--bui-bg)] shadow-[var(--bui-shadow-lg)] bui-animate-scale-in overflow-hidden"
        onKeyDown={handleKeyDown}
      >
        {/* Search input */}
        <div className="flex items-center border-b border-[var(--bui-border)] px-4">
          <svg className="h-5 w-5 shrink-0 text-[var(--bui-text-tertiary)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={placeholder}
            className="flex-1 border-0 bg-transparent px-3 py-3 text-sm text-[var(--bui-text)] outline-none placeholder:text-[var(--bui-text-tertiary)]"
          />
          <kbd className="hidden sm:inline-flex h-5 items-center rounded border border-[var(--bui-border)] bg-[var(--bui-bg-secondary)] px-1.5 text-[10px] font-medium text-[var(--bui-text-tertiary)]">
            ESC
          </kbd>
        </div>

        {/* Command list */}
        <div ref={listRef} className="max-h-72 overflow-y-auto bui-scrollbar py-2">
          {flatCommands.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--bui-text-tertiary)]">
              {emptyMessage}
            </div>
          ) : (
            Object.entries(groupedCommands).map(([group, cmds]) => (
              <div key={group}>
                <div className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--bui-text-tertiary)]">
                  {group}
                </div>
                {cmds.map((cmd) => {
                  globalIndex++;
                  const idx = globalIndex;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      data-index={idx}
                      onClick={() => {
                        if (!cmd.disabled) {
                          cmd.onSelect();
                          setOpen(false);
                        }
                      }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      disabled={cmd.disabled}
                      className={cn(
                        "flex w-full items-center gap-3 px-4 py-2 text-sm transition-colors",
                        isSelected
                          ? "bg-[var(--bui-bg-active)] text-[var(--bui-text)]"
                          : "text-[var(--bui-text-secondary)]",
                        cmd.disabled && "opacity-40 cursor-not-allowed"
                      )}
                    >
                      {cmd.icon && <span className="h-4 w-4 shrink-0">{cmd.icon}</span>}
                      <div className="flex-1 text-left min-w-0">
                        <div className="truncate">{cmd.label}</div>
                        {cmd.description && (
                          <div className="truncate text-xs text-[var(--bui-text-tertiary)]">{cmd.description}</div>
                        )}
                      </div>
                      {cmd.shortcut && (
                        <div className="flex items-center gap-0.5">
                          {cmd.shortcut.map((key, i) => (
                            <kbd
                              key={i}
                              className="h-5 min-w-[1.25rem] inline-flex items-center justify-center rounded border border-[var(--bui-border)] bg-[var(--bui-bg-secondary)] px-1 text-[10px] font-medium text-[var(--bui-text-tertiary)]"
                            >
                              {key}
                            </kbd>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 border-t border-[var(--bui-border)] px-4 py-2 text-xs text-[var(--bui-text-tertiary)]">
          <span className="inline-flex items-center gap-1">
            <kbd className="h-4 min-w-[1rem] inline-flex items-center justify-center rounded border border-[var(--bui-border)] bg-[var(--bui-bg-secondary)] px-0.5 text-[9px]">↑↓</kbd>
            Navigate
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="h-4 min-w-[1rem] inline-flex items-center justify-center rounded border border-[var(--bui-border)] bg-[var(--bui-bg-secondary)] px-0.5 text-[9px]">↵</kbd>
            Select
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="h-4 min-w-[1rem] inline-flex items-center justify-center rounded border border-[var(--bui-border)] bg-[var(--bui-bg-secondary)] px-0.5 text-[9px]">esc</kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  );
}

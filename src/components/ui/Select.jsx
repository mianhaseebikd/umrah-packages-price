"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Select({
  label,
  name,
  options = [],
  value,
  onChange,
  placeholder = "Select option",
  icon: Icon,
  required = false,
  tone = "default",
  placement = "bottom",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const rootRef = useRef(null);
  const listId = useId();
  const selected = options.find((option) => option.value === value);
  const isGlass = tone === "glass";
  const isLight = tone === "light";
  const openUpward = placement === "top" || (placement === "auto" && dropUp);

  useEffect(() => {
    if (!open) return undefined;

    if (placement === "auto" && rootRef.current) {
      const rect = rootRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setDropUp(spaceBelow < 230);
    }

    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, placement]);

  return (
    <div ref={rootRef} className={cn("relative flex min-w-0 flex-col gap-2", className)}>
      {label ? (
        <span
          className={cn(
            "text-xs font-medium",
            isGlass ? "text-white/75" : "text-navy/70",
          )}
        >
          {label}
        </span>
      ) : null}

      <input type="hidden" name={name} value={value || ""} required={required} />

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex h-11 w-full cursor-pointer items-center gap-2 rounded-lg border px-3 text-left text-sm transition-colors",
          isGlass
            ? open
              ? "border-teal/70 bg-white/20 text-white"
              : "border-white/25 bg-white/10 text-white hover:bg-white/15"
            : isLight
              ? open
                ? "border-teal bg-white text-navy"
                : "border-border bg-white/80 text-navy hover:border-teal/60"
              : open
                ? "border-teal bg-white text-text"
                : "border-border bg-background text-text hover:border-teal/60",
          !selected && (isGlass ? "text-white/60" : "text-muted"),
        )}
      >
        {Icon ? (
          <Icon className="h-4 w-4 shrink-0 text-teal" strokeWidth={2} />
        ) : null}
        <span className="min-w-0 flex-1 truncate">
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-colors",
            isGlass ? "text-white/70" : "text-muted",
            open && "text-teal",
          )}
          strokeWidth={2}
        />
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          className={cn(
            "theme-scrollbar absolute right-0 left-0 z-50 max-h-52 overflow-auto rounded-lg border border-border bg-white py-1",
            openUpward ? "bottom-[calc(100%+6px)]" : "top-[calc(100%+6px)]",
          )}
        >
          {options.map((option) => {
            const isActive = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-2 px-3 py-2.5 text-left text-sm transition-colors",
                    isActive
                      ? "bg-light-blue font-medium text-navy"
                      : "text-text hover:bg-light-blue hover:text-navy",
                  )}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                >
                  <span className="min-w-0 flex-1 truncate">{option.label}</span>
                  {isActive ? (
                    <Check className="h-4 w-4 shrink-0 text-teal" strokeWidth={2.2} />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

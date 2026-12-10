"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Baby, ChevronDown, Minus, Plus, Users } from "lucide-react";
import { cn } from "@/lib/utils";

function summarize(adults, children) {
  const parts = [`${adults} Adult${adults === 1 ? "" : "s"}`];
  if (children > 0) {
    parts.push(`${children} Child${children === 1 ? "" : "ren"}`);
  }
  return parts.join(", ");
}

function Counter({ value, min = 0, max = 9, onChange }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-light-blue px-1.5 py-1">
      <button
        type="button"
        aria-label="Decrease"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-teal text-white transition-colors hover:bg-[#1aa894] disabled:cursor-not-allowed disabled:bg-teal/35"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
      </button>
      <span className="min-w-6 text-center text-sm font-semibold text-navy">{value}</span>
      <button
        type="button"
        aria-label="Increase"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-teal text-white transition-colors hover:bg-[#1aa894] disabled:cursor-not-allowed disabled:bg-teal/35"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
      </button>
    </div>
  );
}

export default function TravelersPicker({
  label = "Travelers",
  name = "travelers",
  value,
  onChange,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [adults, setAdults] = useState(value?.adults ?? 2);
  const [children, setChildren] = useState(value?.children ?? 0);
  const rootRef = useRef(null);
  const panelId = useId();
  const summary = summarize(adults, children);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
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
  }, [open]);

  const handleDone = () => {
    onChange?.({
      adults,
      children,
      label: summarize(adults, children),
    });
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn("relative flex min-w-0 flex-col gap-2", className)}>
      {label ? <span className="text-xs font-medium text-navy/70">{label}</span> : null}
      <input type="hidden" name={name} value={summary} />
      <input type="hidden" name="adults" value={adults} />
      <input type="hidden" name="children" value={children} />

      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex h-11 w-full cursor-pointer items-center gap-2 rounded-lg border px-3 text-left text-sm transition-colors",
          open
            ? "border-teal bg-white text-navy"
            : "border-border bg-white text-navy hover:border-teal/60",
        )}
      >
        <Users className="h-4 w-4 shrink-0 text-teal" strokeWidth={2} />
        <span className="min-w-0 flex-1 truncate">{summary}</span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-muted", open && "text-teal")}
          strokeWidth={2}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Select travelers"
          className="absolute top-[calc(100%+8px)] right-0 z-50 w-[300px] rounded-2xl border border-border bg-white p-4 sm:w-[320px]"
        >
          <p className="mb-4 text-sm font-semibold text-navy">Number of Travelers</p>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-xl bg-light-blue/60 px-3 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-teal">
                  <Users className="h-4 w-4" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy">Adults</p>
                  <p className="text-xs text-muted">12 Years & above</p>
                </div>
              </div>
              <Counter value={adults} min={1} max={9} onChange={setAdults} />
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl bg-light-blue/60 px-3 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-teal">
                  <Baby className="h-4 w-4" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy">Children</p>
                  <p className="text-xs text-muted">0 - 11 Years</p>
                </div>
              </div>
              <Counter value={children} min={0} max={6} onChange={setChildren} />
            </div>
          </div>

          <div className="mt-4 flex justify-end border-t border-border pt-4">
            <button
              type="button"
              onClick={handleDone}
              className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1aa894]"
            >
              Done
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

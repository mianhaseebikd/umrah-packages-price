"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const FULL_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parseValue(value) {
  if (!value || !/^\d{4}-\d{2}$/.test(value)) return null;
  const [year, month] = value.split("-").map(Number);
  return { year, month };
}

function formatValue(year, month) {
  return `${year}-${String(month).padStart(2, "0")}`;
}

function formatLabel(value) {
  const parsed = parseValue(value);
  if (!parsed) return "";
  return `${FULL_MONTHS[parsed.month - 1]} ${parsed.year}`;
}

export default function MonthPicker({
  label = "Travel Month",
  name = "month",
  value = "",
  onChange,
  placeholder = "Select month",
  required = false,
  className = "",
}) {
  const parsed = parseValue(value);
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(parsed?.year || 2026);
  const [today, setToday] = useState(null);
  const rootRef = useRef(null);
  const panelId = useId();
  const currentYear = today?.getFullYear() ?? 2026;
  const currentMonth = today ? today.getMonth() + 1 : 1;

  useEffect(() => {
    const date = new Date();
    setToday(date);
    if (!parsed?.year) setViewYear(date.getFullYear());
  }, [parsed?.year]);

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

  useEffect(() => {
    if (parsed?.year) setViewYear(parsed.year);
  }, [parsed?.year]);

  const displayLabel = formatLabel(value);
  const canGoPrev = !today || viewYear > currentYear;

  return (
    <div ref={rootRef} className={cn("relative flex min-w-0 flex-col gap-2", className)}>
      {label ? <span className="text-xs font-medium text-navy/70">{label}</span> : null}
      <input type="hidden" name={name} value={value || ""} required={required} />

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
          !displayLabel && "text-muted",
        )}
      >
        <CalendarDays className="h-4 w-4 shrink-0 text-teal" strokeWidth={2} />
        <span className="min-w-0 flex-1 truncate">
          {displayLabel || placeholder}
        </span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-muted", open && "text-teal")}
          strokeWidth={2}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Select travel month"
          className="absolute top-[calc(100%+8px)] left-0 z-50 w-[292px] rounded-2xl border border-border bg-white p-4"
        >
          <div className="mb-3 rounded-xl bg-light-blue px-3 py-2.5">
            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous year"
                disabled={!canGoPrev}
                onClick={() => setViewYear((year) => year - 1)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-navy transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <p className="text-sm font-bold text-navy">{viewYear}</p>
              <button
                type="button"
                aria-label="Next year"
                onClick={() => setViewYear((year) => year + 1)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-navy transition-colors hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="mb-2 text-xs font-medium text-muted">Select a month</p>

          <div className="grid grid-cols-3 gap-2">
            {MONTHS.map((monthLabel, index) => {
              const monthNumber = index + 1;
              const monthValue = formatValue(viewYear, monthNumber);
              const isSelected = value === monthValue;
              const isPast = Boolean(
                today &&
                  (viewYear < currentYear ||
                    (viewYear === currentYear && monthNumber < currentMonth)),
              );
              const isCurrent =
                today && viewYear === currentYear && monthNumber === currentMonth;

              return (
                <button
                  key={monthValue}
                  type="button"
                  disabled={isPast}
                  onClick={() => {
                    onChange(monthValue);
                    setOpen(false);
                  }}
                  className={cn(
                    "h-10 cursor-pointer rounded-xl border text-sm font-semibold transition-colors",
                    isSelected
                      ? "border-teal bg-teal text-white"
                      : isPast
                        ? "cursor-not-allowed border-transparent bg-background text-muted"
                        : isCurrent
                          ? "border-teal/40 bg-light-blue text-navy hover:border-teal hover:bg-teal hover:text-white"
                          : "border-transparent bg-light-blue/70 text-navy hover:border-teal hover:bg-teal hover:text-white",
                  )}
                >
                  {monthLabel}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

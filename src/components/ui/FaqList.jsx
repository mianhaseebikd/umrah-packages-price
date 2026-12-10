"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Standard site FAQ accordion — teal left accent, dividers, + icon, no box shadow.
 * Reuse anywhere: <FaqList items={[{q,a}]} title="Frequently Asked Questions" />
 */
export default function FaqList({
  items = [],
  title = "Frequently Asked Questions",
  className = "",
  defaultOpen = 0,
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  if (!items.length) return null;

  return (
    <div className={cn("w-full", className)}>
      {title ? (
        <h2 className="mb-3 text-2xl font-bold tracking-tight text-navy sm:text-[1.75rem]">
          {title}
        </h2>
      ) : null}

      <div>
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.q} className="border-b border-[#e5e7eb]">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 py-3.5 text-left"
                onClick={() =>
                  setOpenIndex((current) => (current === index ? -1 : index))
                }
                aria-expanded={isOpen}
              >
                <span
                  className={cn(
                    "border-l-[3px] pl-3.5 text-[15px] font-medium leading-snug sm:text-base",
                    isOpen ? "border-teal text-teal" : "border-teal text-navy",
                  )}
                >
                  {item.q}
                </span>
                <Plus
                  className={cn(
                    "h-5 w-5 shrink-0 text-teal transition-transform duration-200",
                    isOpen ? "rotate-45" : "",
                  )}
                  strokeWidth={2.2}
                />
              </button>
              {isOpen ? (
                <div className="pb-4 pl-[17px]">
                  <p className="text-[15px] leading-7 text-muted">{item.a}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

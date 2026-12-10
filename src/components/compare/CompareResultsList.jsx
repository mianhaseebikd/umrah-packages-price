"use client";

import Image from "next/image";
import { Check, Plus, X } from "lucide-react";
import { formatPKR } from "@/lib/packages";
import { useCompare } from "@/context/CompareContext";

export default function CompareResultsList({
  packages = [],
  title = "Suggested for you",
  subtitle = "",
}) {
  const { selected, count, max, isSelected, toggleCompare, removeCompare, clearCompare } =
    useCompare();

  return (
    <div className="space-y-6">
      {count > 0 ? (
        <div className="rounded-2xl border border-border bg-white p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-navy">
              Selected {count}/{max}
            </p>
            <button
              type="button"
              onClick={clearCompare}
              className="cursor-pointer text-sm font-medium text-muted hover:text-teal"
            >
              Clear all
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {selected.map((pkg) => (
              <div
                key={pkg.id}
                className="flex min-w-[200px] items-center gap-2 rounded-xl bg-light-blue px-2.5 py-2"
              >
                <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-white">
                  <Image
                    src={pkg.image}
                    alt=""
                    fill
                    quality={35}
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-navy">
                    {pkg.title}
                  </p>
                  <p className="text-[11px] text-teal">
                    {formatPKR(pkg.pricePerPerson)}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${pkg.title}`}
                  onClick={() => removeCompare(pkg.id)}
                  className="cursor-pointer rounded-md p-1 text-muted hover:bg-white hover:text-navy"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div>
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-teal">{title}</p>
            <h3 className="text-xl font-semibold text-navy">
              {packages.length} package{packages.length === 1 ? "" : "s"} found
            </h3>
            {subtitle ? <p className="text-sm text-muted">{subtitle}</p> : null}
          </div>
          <p className="text-sm text-muted">
            Selected {count}/{max}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {packages.map((pkg) => {
            const added = isSelected(pkg.id);
            const full = count >= max && !added;

            return (
              <article
                key={pkg.id}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4"
              >
                <div className="relative h-28 w-full overflow-hidden rounded-xl bg-light-blue sm:h-24 sm:w-36 sm:shrink-0">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    quality={40}
                    sizes="144px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-[15px] font-bold text-navy sm:text-base">
                    {pkg.title}
                  </h4>
                  <p className="mt-1 text-sm text-muted">
                    {pkg.departureCity} · {pkg.travelMonthLabel} · {pkg.packageType}{" "}
                    · {pkg.duration}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {pkg.makkahHotel} · {pkg.madinahHotel}
                  </p>
                  <p className="mt-2 text-lg font-bold text-navy">
                    {formatPKR(pkg.pricePerPerson)}
                    <span className="ml-1 text-xs font-medium text-muted">
                      / person
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  disabled={full}
                  onClick={() => toggleCompare(pkg)}
                  className={`inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                    added
                      ? "bg-navy text-white hover:bg-navy/90"
                      : full
                        ? "cursor-not-allowed bg-light-blue text-muted"
                        : "bg-teal text-white hover:bg-teal-hover"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      {full ? "Limit reached" : "Add to compare"}
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

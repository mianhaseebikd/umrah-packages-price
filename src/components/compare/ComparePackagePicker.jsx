"use client";

import { useMemo, useState, useTransition } from "react";
import Image from "next/image";
import { Check, Layers, MapPin, Plus, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import MonthPicker from "@/components/ui/MonthPicker";
import { DEPARTURE_CITIES, PACKAGE_TYPES } from "@/lib/constants";
import { formatPKR, searchPackages } from "@/lib/packages";
import { useCompare } from "@/context/CompareContext";

export default function ComparePackagePicker() {
  const { selected, count, max, isSelected, toggleCompare } = useCompare();
  const [pending, startTransition] = useTransition();
  const [city, setCity] = useState("");
  const [month, setMonth] = useState("");
  const [packageType, setPackageType] = useState("");
  const [query, setQuery] = useState({ city: "", month: "", packageType: "" });
  const [searched, setSearched] = useState(false);

  const result = useMemo(
    () =>
      searchPackages({
        city: query.city,
        month: query.month,
        packageType: query.packageType,
      }),
    [query],
  );

  const handleSearch = (event) => {
    event.preventDefault();
    startTransition(() => {
      setQuery({ city, month, packageType });
      setSearched(true);
    });
  };

  const selectedIds = new Set(selected.map((pkg) => pkg.id));

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSearch}
        className="overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-[0_2px_12px_rgba(20,45,78,0.08)] sm:p-5"
      >
        <div className="mb-3">
          <h2 className="text-lg font-semibold text-navy">Search packages to compare</h2>
          <p className="mt-0.5 text-sm text-muted">
            Search like the home page, then add packages one by one. You can add up to{" "}
            {max} packages.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Select
            label="Departure City"
            name="compare-city"
            icon={MapPin}
            options={DEPARTURE_CITIES}
            value={city}
            onChange={setCity}
            placeholder="Select city"
            tone="light"
            placement="bottom"
          />
          <MonthPicker
            label="Travel Month"
            name="compare-month"
            value={month}
            onChange={setMonth}
            placeholder="Select month"
          />
          <Select
            label="Package Type"
            name="compare-type"
            icon={Layers}
            options={PACKAGE_TYPES}
            value={packageType}
            onChange={setPackageType}
            placeholder="Select package"
            tone="light"
            placement="bottom"
          />
        </div>

        <div className="mt-3 flex justify-end">
          <Button
            type="submit"
            size="lg"
            disabled={pending}
            className="h-11 w-full rounded-lg sm:w-auto sm:min-w-[200px]"
          >
            <Search className="h-4 w-4" strokeWidth={2.2} />
            {pending ? "Searching..." : "Search Packages"}
          </Button>
        </div>
      </form>

      {searched ? (
        <div>
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-teal">Search results</p>
              <h3 className="text-xl font-semibold text-navy">
                {result.total} package{result.total === 1 ? "" : "s"} found
              </h3>
              <p className="text-sm text-muted">{result.label}</p>
            </div>
            <p className="text-sm text-muted">
              Selected {count}/{max}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {result.packages.map((pkg) => {
              const added = selectedIds.has(pkg.id) || isSelected(pkg.id);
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
                      className="object-cover"
                      sizes="144px"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-[15px] font-bold text-navy sm:text-base">
                      {pkg.title}
                    </h4>
                    <p className="mt-1 text-sm text-muted">
                      {pkg.departureCity} · {pkg.travelMonthLabel} · {pkg.packageType} ·{" "}
                      {pkg.duration}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {pkg.makkahHotel} · {pkg.madinahHotel}
                    </p>
                    <p className="mt-2 text-lg font-bold text-navy">
                      {formatPKR(pkg.pricePerPerson)}
                      <span className="ml-1 text-xs font-medium text-muted">/ person</span>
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
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-light-blue/40 px-5 py-8 text-center">
          <p className="text-sm text-muted">
            Search by city, month or package type, then tap <strong>Add to compare</strong>.
            Repeat the search to add the next package.
          </p>
        </div>
      )}
    </div>
  );
}

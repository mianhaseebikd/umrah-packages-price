"use client";

import { useTransition } from "react";
import { Layers, MapPin, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import MonthPicker from "@/components/ui/MonthPicker";
import { DEPARTURE_CITIES, PACKAGE_TYPES } from "@/lib/constants";

export default function CompareSearchForm({
  city,
  month,
  packageType,
  max = 4,
  onCityChange,
  onMonthChange,
  onTypeChange,
  onSearch,
}) {
  const [pending, startTransition] = useTransition();

  const handleSubmit = (event) => {
    event.preventDefault();
    startTransition(() => {
      onSearch?.();
    });
  };

  return (
    <form onSubmit={handleSubmit} className="relative z-20 overflow-visible">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-white/80 bg-white/85 backdrop-blur-xl"
      />
      <div className="relative z-10 p-4 sm:p-5">
        <div className="mb-3">
          <h2 className="text-lg font-semibold text-navy">
            Search packages to compare
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Search like the home page, then add packages one by one. You can add
            up to {max} packages.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          <Select
            label="Departure City"
            name="compare-city"
            icon={MapPin}
            options={DEPARTURE_CITIES}
            value={city}
            onChange={onCityChange}
            placeholder="Select city"
            tone="light"
            placement="bottom"
          />
          <MonthPicker
            label="Travel Month"
            name="compare-month"
            value={month}
            onChange={onMonthChange}
            placeholder="Select month"
          />
          <Select
            label="Package Type"
            name="compare-type"
            icon={Layers}
            options={PACKAGE_TYPES}
            value={packageType}
            onChange={onTypeChange}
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
      </div>
    </form>
  );
}

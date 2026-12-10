"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Layers, MapPin, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";
import MonthPicker from "@/components/ui/MonthPicker";
import TravelersPicker from "@/components/ui/TravelersPicker";
import { DEPARTURE_CITIES, PACKAGE_TYPES } from "@/lib/constants";

function buildSearchHref({ city, month, packageType, travelers }) {
  const params = new URLSearchParams();
  if (city) params.set("city", city);
  if (month) params.set("month", month);
  if (packageType) params.set("type", packageType);
  if (travelers?.adults) params.set("adults", String(travelers.adults));
  if (travelers?.children) params.set("children", String(travelers.children));
  const query = params.toString();
  return query ? `/search?${query}` : "/search";
}

export default function SearchForm({
  initialCity = "",
  initialMonth = "",
  initialPackageType = "",
  initialTravelers = null,
  compact = false,
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [city, setCity] = useState(initialCity);
  const [month, setMonth] = useState(initialMonth);
  const [packageType, setPackageType] = useState(initialPackageType);
  const [travelers, setTravelers] = useState(
    initialTravelers || {
      adults: 2,
      children: 0,
      label: "2 Adults",
    },
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    const href = buildSearchHref({ city, month, packageType, travelers });
    startTransition(() => {
      router.push(href);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="relative z-20 overflow-visible">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border border-white/80 bg-white/85 backdrop-blur-xl ${
          compact ? "rounded-2xl" : "rounded-2xl"
        }`}
      />

      <div className={`relative z-10 ${compact ? "p-4 sm:p-5" : "p-4 sm:p-5"}`}>
        <div className="mb-3">
          <h2 className="text-lg font-semibold text-navy">
            {compact ? "Refine search" : "Search Umrah Packages"}
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Choose city, travel month, package type and travelers
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select
            label="Departure City"
            name="city"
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
            name="month"
            value={month}
            onChange={setMonth}
            placeholder="Select month"
          />

          <Select
            label="Package Type"
            name="type"
            icon={Layers}
            options={PACKAGE_TYPES}
            value={packageType}
            onChange={setPackageType}
            placeholder="Select package"
            tone="light"
            placement="bottom"
          />

          <TravelersPicker
            label="Travelers"
            name="travelers"
            value={travelers}
            onChange={setTravelers}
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

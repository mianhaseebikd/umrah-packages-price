"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { formatPKR } from "@/lib/packages";
import {
  getBestValuePackage,
  getCheapestPackage,
  getClosestHotelPackage,
} from "@/lib/packageDetails";
import { cn } from "@/lib/utils";

const ROWS = [
  {
    key: "pricePerPerson",
    label: "Price / person",
    format: (pkg) => formatPKR(pkg.pricePerPerson),
    highlight: "cheapest",
  },
  { key: "priceLabel", label: "Price type" },
  { key: "travelMonthLabel", label: "Travel month" },
  { key: "duration", label: "Duration" },
  {
    key: "nightsSplit",
    label: "Nights (Makkah / Madinah)",
    format: (pkg) => `${pkg.makkahNights ?? "—"} / ${pkg.madinahNights ?? "—"}`,
  },
  { key: "departureCity", label: "Departure city" },
  { key: "airline", label: "Airline" },
  { key: "flightRoute", label: "Flight route" },
  { key: "flightTiming", label: "Flight timings" },
  { key: "baggage", label: "Baggage" },
  { key: "makkahHotel", label: "Makkah hotel" },
  { key: "hotelCategory", label: "Hotel category" },
  {
    key: "makkahDistance",
    label: "Haram distance",
    highlight: "closest",
  },
  { key: "madinahHotel", label: "Madinah hotel" },
  { key: "madinahDistance", label: "Nabawi distance" },
  { key: "roomSharing", label: "Room sharing" },
  { key: "transport", label: "Transport" },
  {
    key: "visaIncluded",
    label: "Visa",
    format: (pkg) => (pkg.visaIncluded ? "Included" : "Not listed"),
  },
  { key: "meals", label: "Meals" },
  {
    key: "ziyaratIncluded",
    label: "Ziyarat",
    format: (pkg) => (pkg.ziyaratIncluded ? "Included" : "Not listed"),
  },
  {
    key: "includes",
    label: "Inclusions",
    format: (pkg) => (pkg.includes || []).join(", ") || "Not listed",
  },
  {
    key: "exclusions",
    label: "Exclusions",
    format: (pkg) => (pkg.exclusions || []).join(", ") || "Not listed",
  },
  { key: "additionalCharges", label: "Additional charges" },
];

export default function ComparisonTable({ packages, onRemove }) {
  if (!packages?.length) return null;

  const cheapest = getCheapestPackage(packages);
  const closest = getClosestHotelPackage(packages);
  const bestValue = getBestValuePackage(packages);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 min-w-[160px] border border-border bg-[#F7F9FC] px-4 py-4 text-left text-sm font-semibold text-navy">
                Feature
              </th>
              {packages.map((pkg) => {
                const badges = [];
                if (bestValue?.id === pkg.id) badges.push("Best value");
                if (cheapest?.id === pkg.id) badges.push("Lowest price");
                if (closest?.id === pkg.id) badges.push("Closest Haram");

                return (
                  <th
                    key={pkg.id}
                    className="min-w-[240px] border border-border bg-white px-4 py-4 text-left align-top"
                  >
                    <div className="relative mb-3 h-32 overflow-hidden rounded-xl bg-light-blue">
                      <Image
                        src={pkg.image}
                        alt={pkg.title}
                        fill
                        className="object-cover"
                        sizes="240px"
                      />
                      {onRemove ? (
                        <button
                          type="button"
                          onClick={() => onRemove(pkg.id)}
                          className="absolute top-2 right-2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-navy"
                          aria-label={`Remove ${pkg.title}`}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      ) : null}
                    </div>
                    <p className="text-sm font-semibold text-navy">{pkg.title}</p>
                    <p className="mt-1 text-sm font-bold text-teal">
                      {formatPKR(pkg.pricePerPerson)}
                      <span className="ml-1 text-[11px] font-medium text-muted">/pp</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full bg-light-blue px-2 py-0.5 text-[11px] font-medium text-navy"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, index) => (
              <tr
                key={row.key}
                className={cn(
                  "align-top",
                  index % 2 === 0 ? "bg-white" : "bg-[#F8FBFD]",
                )}
              >
                <td className="sticky left-0 z-10 border border-border bg-[#F7F9FC] px-4 py-3 text-sm font-medium text-muted">
                  {row.label}
                </td>
                {packages.map((pkg) => {
                  const value = row.format ? row.format(pkg) : pkg[row.key];
                  const isBest =
                    (row.highlight === "cheapest" && cheapest?.id === pkg.id) ||
                    (row.highlight === "closest" && closest?.id === pkg.id);

                  return (
                    <td
                      key={`${pkg.id}-${row.key}`}
                      className={cn(
                        "border border-border px-4 py-3 text-sm text-navy",
                        isBest && "font-semibold text-teal",
                      )}
                    >
                      {value ?? "Not listed"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

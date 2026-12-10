"use client";

import Image from "next/image";
import { useCompare } from "@/context/CompareContext";
import { formatPKR } from "@/lib/packages";

const ROWS = [
  { key: "pricePerPerson", label: "Price / person", format: (pkg) => formatPKR(pkg.pricePerPerson) },
  { key: "travelMonthLabel", label: "Travel month" },
  { key: "duration", label: "Duration" },
  { key: "hotelCategory", label: "Hotel category" },
  { key: "roomSharing", label: "Room sharing" },
  { key: "makkahHotel", label: "Makkah hotel" },
  { key: "makkahDistance", label: "Haram distance" },
  { key: "madinahHotel", label: "Madinah hotel" },
  { key: "madinahDistance", label: "Nabawi distance" },
  { key: "flight", label: "Flight" },
  { key: "departureCity", label: "Departure" },
];

export default function ComparePanel() {
  const { selected, count, clearCompare } = useCompare();

  if (count < 2) return null;

  const best = [...selected].sort((a, b) => a.pricePerPerson - b.pricePerPerson)[0];

  return (
    <section id="compare-panel" className="bg-white py-12 sm:py-16">
      <div className="mx-auto w-full max-w-[1250px] px-4 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-teal">Side by side</p>
            <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              Package Comparison
            </h2>
            <p className="mt-2 text-sm text-muted">
              Suggested best value:{" "}
              <span className="font-semibold text-teal">{best.title}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={clearCompare}
            className="h-10 w-fit cursor-pointer rounded-xl bg-light-blue px-4 text-sm font-semibold text-navy transition-colors hover:bg-teal hover:text-white"
          >
            Clear comparison
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl bg-light-blue/40 p-4">
          <table className="min-w-full border-separate border-spacing-0">
            <thead>
              <tr>
                <th className="sticky left-0 bg-light-blue/40 px-3 py-3 text-left text-sm font-semibold text-navy">
                  Feature
                </th>
                {selected.map((pkg) => (
                  <th key={pkg.id} className="min-w-[220px] px-3 py-3 text-left">
                    <div className="relative mb-3 h-28 overflow-hidden rounded-xl bg-white">
                      <Image
                        src={pkg.image}
                        alt={pkg.title}
                        fill
                        className="object-cover"
                        sizes="220px"
                      />
                    </div>
                    <p className="text-sm font-semibold text-navy">{pkg.title}</p>
                    <p className="mt-1 text-xs text-muted">{pkg.packageType}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.key} className="align-top">
                  <td className="sticky left-0 bg-light-blue/40 px-3 py-3 text-sm font-medium text-muted">
                    {row.label}
                  </td>
                  {selected.map((pkg) => (
                    <td key={`${pkg.id}-${row.key}`} className="px-3 py-3 text-sm text-navy">
                      {row.format ? row.format(pkg) : pkg[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

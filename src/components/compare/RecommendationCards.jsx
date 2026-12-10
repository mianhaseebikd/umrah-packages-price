"use client";

import Image from "next/image";
import {
  BedDouble,
  Hotel,
  MapPin,
  Plane,
  Sparkles,
} from "lucide-react";
import OperatorContact from "@/components/compare/OperatorContact";
import { formatPKR } from "@/lib/packages";

function PackageDetailBlock({ pkg, label, why, compromises = [] }) {
  return (
    <article className="card-shadow flex h-full flex-col overflow-hidden rounded-2xl bg-white">
      <div className="relative h-40 bg-light-blue">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          className="object-cover"
          sizes="400px"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white">
          <Sparkles className="h-3 w-3 text-teal" />
          {label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg font-semibold text-navy">{pkg.title}</h3>
        <p className="mt-1 text-sm font-bold text-teal">
          {formatPKR(pkg.pricePerPerson)}
          <span className="ml-1 text-xs font-medium text-muted">/ person (listed estimate)</span>
        </p>
        <p className="mt-3 text-sm leading-6 text-muted">{why}</p>

        <ul className="mt-4 space-y-2 text-sm text-muted">
          <li className="flex gap-2">
            <Hotel className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            <span>
              Makkah: {pkg.makkahHotel} · {pkg.makkahDistance}
            </span>
          </li>
          <li className="flex gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            <span>
              Madinah: {pkg.madinahHotel} · {pkg.madinahDistance}
            </span>
          </li>
          <li className="flex gap-2">
            <Plane className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            <span>
              {pkg.flight} · Transport: {pkg.transport}
            </span>
          </li>
          <li className="flex gap-2">
            <BedDouble className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            <span>
              {pkg.roomSharing} · {pkg.duration}
            </span>
          </li>
        </ul>

        <div className="mt-4">
          <p className="text-xs font-semibold tracking-wide text-navy uppercase">
            Included
          </p>
          <p className="mt-1 text-sm text-muted">
            {(pkg.includes || []).join(", ") || "Not listed"}
          </p>
        </div>

        <div className="mt-3">
          <p className="text-xs font-semibold tracking-wide text-navy uppercase">
            Exclusions / limits
          </p>
          <p className="mt-1 text-sm text-muted">
            {[...(compromises || []), ...(pkg.exclusions || [])]
              .filter(Boolean)
              .slice(0, 4)
              .join(" · ") || "Not listed"}
          </p>
        </div>

        {pkg.itinerary?.items?.length ? (
          <div className="mt-4">
            <p className="text-xs font-semibold tracking-wide text-navy uppercase">
              Day-wise itinerary
            </p>
            <p className="mt-1 text-[11px] text-muted">{pkg.itinerary.label}</p>
            <ul className="mt-2 space-y-1.5">
              {pkg.itinerary.items.slice(0, 6).map((item) => (
                <li key={`${pkg.id}-day-${item.day}`} className="text-sm text-muted">
                  <span className="font-medium text-navy">Day {item.day}:</span>{" "}
                  {item.title} — {item.detail}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-5">
          <OperatorContact operator={pkg.operator} packageTitle={pkg.title} />
        </div>
      </div>
    </article>
  );
}

export default function RecommendationCards({ recommendations }) {
  if (!recommendations) return null;
  const { cards = [], alternatives = [], budgetNote } = recommendations;

  if (!cards.length && !alternatives.length) return null;

  return (
    <section className="space-y-6">
      <div className="text-center">
        <p className="text-sm font-medium text-teal">Personalized recommendations</p>
        <h2 className="mt-1 text-2xl font-semibold text-navy sm:text-3xl">
          AI suggestion cards
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted">
          Demo advisor labels based on your selected listed packages. Confirm final
          rates with the operator before booking.
        </p>
      </div>

      {budgetNote ? (
        <p className="rounded-xl bg-light-blue px-4 py-3 text-sm text-navy">{budgetNote}</p>
      ) : null}

      {cards.length ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {cards.map((card) => (
            <PackageDetailBlock
              key={`${card.label}-${card.package.id}`}
              pkg={card.package}
              label={card.label}
              why={card.why}
              compromises={card.compromises}
            />
          ))}
        </div>
      ) : null}

      {alternatives.length ? (
        <div>
          <h3 className="mb-3 text-lg font-semibold text-navy">
            Catalog alternatives under budget
          </h3>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {alternatives.map((pkg) => (
              <PackageDetailBlock
                key={`alt-${pkg.id}`}
                pkg={pkg}
                label="Budget alternative"
                why="Listed catalog option under your stated budget. Not part of your original compare selection."
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

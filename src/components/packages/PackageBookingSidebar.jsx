"use client";

import { useMemo, useState } from "react";
import { CalendarDays, MessageCircle, Plane } from "lucide-react";
import MonthPicker from "@/components/ui/MonthPicker";
import TravelersPicker from "@/components/ui/TravelersPicker";
import { SITE } from "@/lib/constants";
import { formatPKR } from "@/lib/packages";

export default function PackageBookingSidebar({ detail }) {
  const [month, setMonth] = useState("");
  const [travelers, setTravelers] = useState({
    adults: 1,
    children: 0,
    label: "1 Adult",
  });

  const totalTravelers = (travelers.adults || 0) + (travelers.children || 0);

  const waHref = useMemo(() => {
    const phone = SITE.phone.replace(/[^\d]/g, "") || "923000000000";
    const text = encodeURIComponent(
      `Assalamualaikum, I want to book: ${detail.title}. Travelers: ${travelers.label || totalTravelers}. Month: ${month || "flexible"}.`,
    );
    return `https://wa.me/${phone}?text=${text}`;
  }, [detail.title, month, totalTravelers, travelers.label]);

  return (
    <aside
      id="book-package"
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-white shadow-[0_10px_30px_rgba(20,45,78,0.1)]"
    >
      <div className="bg-navy px-5 py-4">
        <h2 className="text-lg font-semibold text-white">Book This Package</h2>
        <p className="mt-1 text-sm text-white/70">
          Start your Umrah journey today
        </p>
      </div>

      <div className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-muted">Package Price</p>
            <p className="mt-1 text-[1.65rem] leading-none font-bold tracking-tight text-navy">
              {formatPKR(detail.pricePerPerson)}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-blue px-3 py-1.5 text-[12px] font-semibold text-navy">
            <CalendarDays className="h-3.5 w-3.5 text-teal" strokeWidth={2.2} />
            {detail.days} Days
          </span>
        </div>

        <MonthPicker
          label="Select Your Travel Date"
          name="travelMonth"
          value={month}
          onChange={setMonth}
          placeholder="Choose Date"
        />

        <TravelersPicker
          label="Number of Passengers"
          name="travelers"
          value={travelers}
          onChange={setTravelers}
        />

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal text-sm font-bold text-white transition-colors hover:bg-teal-hover hover:text-white"
        >
          <Plane className="h-4 w-4" strokeWidth={2.2} />
          Book Now
        </a>

        <p className="text-center text-xs font-medium tracking-wide text-muted">
          — OR —
        </p>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-teal bg-white text-sm font-semibold text-teal transition-colors hover:bg-light-blue hover:text-teal"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
          Chat on WhatsApp
        </a>
      </div>
    </aside>
  );
}

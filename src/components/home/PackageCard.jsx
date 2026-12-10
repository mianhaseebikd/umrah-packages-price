import Image from "next/image";
import Link from "next/link";
import {
  Bus,
  Flag,
  Hotel,
  MapPin,
  Plane,
  Star,
  Ticket,
} from "lucide-react";
import { formatPKR, getPackageSlug } from "@/lib/packages";

function parseNights(duration) {
  const match = String(duration || "").match(/(\d+)\s*Nights?/i);
  return match ? Number(match[1]) : null;
}

function parseDays(duration) {
  const match = String(duration || "").match(/(\d+)\s*Days?/i);
  return match ? Number(match[1]) : null;
}

function nightSplit(duration) {
  const nights = parseNights(duration);
  const days = parseDays(duration);
  const total = nights || (days ? days - 1 : 6);
  const makkah = Math.max(1, Math.ceil(total * 0.55));
  const madinah = Math.max(1, total - makkah);
  return { days: days || total + 1, nights: total, makkah, madinah };
}

function hasInclude(includes = [], ...keys) {
  const joined = includes.join(" ").toLowerCase();
  return keys.some((key) => joined.includes(key));
}

const AMENITIES = [
  { key: "flight", label: "Flights", Icon: Plane, match: ["flight"] },
  { key: "transfer", label: "Transfer", Icon: Bus, match: ["transport"] },
  { key: "hotels", label: "Hotels", Icon: Hotel, match: ["hotel"] },
  { key: "activities", label: "Activities", Icon: Ticket, match: ["ziarat", "ziyarat", "meal"] },
];

export default function PackageCard({ packageData }) {
  const {
    title,
    image,
    pricePerPerson,
    originalPrice: listedOriginal,
    duration,
    roomSharing,
    packageType,
    includes = [],
    isPopular: popularFlag,
  } = packageData;

  const { days, nights, makkah, madinah } = nightSplit(duration);
  const originalPrice = listedOriginal || Math.round(pricePerPerson * 1.2);
  const isPopular =
    Boolean(popularFlag) ||
    packageType === "Premium" ||
    packageType === "Luxury" ||
    pricePerPerson >= 300000;
  const rating = (4.7 + ((pricePerPerson % 30) / 100)).toFixed(2);

  const amenities = AMENITIES.map((item) => ({
    ...item,
    active: hasInclude(includes, ...item.match) || item.key === "hotels" || item.key === "flight",
  }));

  return (
    <article className="card-shadow card-shadow-lift group flex h-full flex-col overflow-hidden rounded-[20px] bg-white font-sans">
      {/* Image */}
      <div className="relative aspect-[16/11] overflow-hidden bg-light-blue">
        <Image
          src={image}
          alt={title}
          fill
          quality={45}
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1250px) 50vw, 380px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        <span className="absolute top-3 right-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-navy shadow-sm">
          {days} Days {nights} Nights
        </span>

        {isPopular && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-[2px]">
            <Flag className="h-3 w-3" strokeWidth={2.2} />
            Popular
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-4 pt-4 pb-4 sm:px-5">
        <h3 className="text-[16px] leading-snug font-bold tracking-tight text-navy sm:text-[17px]">
          {title}
        </h3>

        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-1.5 text-[12px] text-muted sm:text-[13px]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-teal" strokeWidth={2.2} />
            <span className="truncate">
              Makkah {makkah} night{makkah > 1 ? "s" : ""} · Madinah {madinah}{" "}
              night{madinah > 1 ? "s" : ""}
            </span>
          </p>
          <p className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold text-navy">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={0} />
            {rating}
          </p>
        </div>

        {/* Amenities — icon + label in one row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-3">
          {amenities.map(({ key, label, Icon, active }) => (
            <div
              key={key}
              className={`inline-flex items-center gap-1.5 ${
                active ? "text-navy" : "text-muted/50"
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? "text-teal" : ""}`} strokeWidth={2} />
              <span className="text-[13px] font-semibold tracking-tight">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Price + note — price takes more width */}
        <div className="mt-4 flex items-center gap-3">
          <div className="min-w-0 flex-[1.4]">
            <p className="text-[13px] text-muted line-through">
              {formatPKR(originalPrice)}
            </p>
            <p className="mt-0.5 text-[18px] leading-none font-bold tracking-tight text-navy sm:text-[20px]">
              {formatPKR(pricePerPerson)}
              <span className="text-[13px] font-medium text-muted">/</span>
            </p>
          </div>

          <div className="h-10 w-px shrink-0 bg-border" />

          <p className="max-w-[38%] flex-none text-[13px] leading-4 text-muted">
            <span className="font-semibold text-navy">Note:</span> Starting from
            per person on {roomSharing?.toLowerCase() || "twin sharing"}
          </p>
        </div>

        <div className="mt-auto pt-4">
          <Link
            href={`/packages/${getPackageSlug(packageData)}`}
            prefetch={false}
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-teal text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

import Image from "next/image";
import {
  BedDouble,
  Check,
  Headphones,
  MapPin,
  Plane,
  ShieldCheck,
} from "lucide-react";
import Container from "@/components/ui/Container";

const HIGHLIGHT_ICONS = {
  flights: Plane,
  hotels: BedDouble,
  support: Headphones,
  travel: ShieldCheck,
};

function SectionTitle({ children }) {
  return (
    <h2 className="text-2xl font-semibold tracking-tight text-navy">
      {children}
    </h2>
  );
}

function HotelCurveCard({ hotel }) {
  const clipId = `hotel-clip-${hotel.name.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <article className="card-shadow card-shadow-lift relative h-[168px] overflow-hidden rounded-[18px] bg-white">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M0.14,0 C0.28,0.22 0.28,0.78 0.14,1 L1,1 L1,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Larger image area — lighter white cover */}
      <div
        className="absolute inset-y-0 right-0 z-[1] w-[58%]"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 55vw, 300px"
        />
      </div>

      <svg
        className="pointer-events-none absolute inset-y-0 right-0 z-[2] h-full w-[58%]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M14,0 C28,22 28,78 14,100"
          fill="none"
          stroke="var(--teal)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative z-[3] flex h-full w-[48%] flex-col justify-center gap-2 px-3.5 py-3">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-teal px-2 py-[3px] text-[11px] font-semibold text-white">
          <MapPin className="h-3 w-3 shrink-0" strokeWidth={2.3} />
          {hotel.location}
        </span>

        <h3 className="text-[16px] leading-snug font-bold tracking-tight text-navy sm:text-[17px]">
          {hotel.name}
        </h3>

        <p className="text-[12px] leading-4 text-muted">{hotel.distance}</p>

        <p className="text-[12px] leading-4 font-medium text-navy">
          Shuttle Service:{" "}
          <span className="font-semibold text-teal">
            {hotel.shuttle || "Available"}
          </span>
        </p>

        <p className="text-[13px] font-semibold text-navy">
          <span className="text-teal">{hotel.rating}</span>{" "}
          <span className="font-medium text-muted">
            ({hotel.reviews} reviews)
          </span>
        </p>
      </div>
    </article>
  );
}

export default function PackageDetailContent({ detail }) {
  return (
    <section className="bg-white py-8 sm:py-10">
      <Container>
        <div className="space-y-8">
          {/* 1. Overview */}
          <div>
            <SectionTitle>{detail.overviewHeading}</SectionTitle>
            <p className="mt-3 text-[15px] leading-7 text-muted">
              {detail.overviewParagraphs[0]}
            </p>

            <div className="mt-5 overflow-x-auto rounded-2xl bg-light-blue px-3 py-5 sm:px-4">
              <div className="flex min-w-[520px] items-stretch sm:min-w-0">
                {detail.highlights.map((item, index) => {
                  const Icon = HIGHLIGHT_ICONS[item.key] || ShieldCheck;
                  return (
                    <div
                      key={item.key}
                      className={`flex flex-1 flex-col items-center justify-center gap-2 px-2 py-1 text-center ${
                        index > 0 ? "border-l border-teal/25" : ""
                      }`}
                    >
                      <Icon className="h-6 w-6 text-teal sm:h-7 sm:w-7" strokeWidth={1.75} />
                      <span className="text-[11px] font-semibold text-navy sm:text-[13px]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Inclusions */}
          <div>
            <SectionTitle>What&apos;s Included?</SectionTitle>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-3">
              {detail.inclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[15px] text-navy"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Content under inclusions */}
          <div className="py-1">
            {(detail.detailParagraphs || [detail.overviewParagraphs[1]])
              .filter(Boolean)
              .map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="mt-2 text-[15px] leading-7 text-muted first:mt-0"
                >
                  {paragraph}
                </p>
              ))}
          </div>

          {/* 4. Hotels */}
          <div>
            <SectionTitle>{detail.hotelsHeading}</SectionTitle>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {detail.hotels.map((hotel) => (
                <HotelCurveCard key={hotel.name} hotel={hotel} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

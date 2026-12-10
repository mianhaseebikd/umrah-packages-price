import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import Container from "@/components/ui/Container";
import { DURATION_PACKAGES } from "@/lib/homeSections";

function DurationCard({ item }) {
  const amount = item.fromPrice.toLocaleString("en-PK");
  const clipId = `dur-clip-${item.id}`;

  return (
    <Link
      href={`/${item.days}-days-umrah-package`}
      prefetch={false}
      className="card-shadow card-shadow-lift group relative block h-[148px] overflow-hidden rounded-[16px] bg-white font-sans text-navy hover:text-navy"
    >
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M0.02,0 C0.24,0.22 0.24,0.78 0.02,1 L1,1 L1,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        className="absolute inset-y-0 right-0 z-[1] w-[46%]"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          quality={45}
          loading="lazy"
          className="object-cover object-center"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
        />
      </div>

      <svg
        className="pointer-events-none absolute inset-y-0 right-0 z-[2] h-full w-[46%]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M2,0 C24,22 24,78 2,100"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative z-[3] flex h-full w-[60%] flex-col justify-between px-3.5 py-2.5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-teal px-2 py-[3px] text-[11px] font-semibold text-white">
            <CalendarDays className="h-3 w-3 shrink-0" strokeWidth={2.3} />
            {item.days} Days
          </span>

          <h3 className="mt-1.5 text-[15px] leading-snug font-bold tracking-tight text-navy transition-colors group-hover:text-teal-hover sm:text-[16px]">
            {item.title}
          </h3>
          <p className="mt-0.5 text-[12px] leading-4 text-muted sm:text-[13px]">
            {item.tagline}
          </p>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] leading-none text-muted">From Rs</p>
            <p className="mt-1 truncate text-[16px] leading-none font-bold tracking-tight text-teal sm:text-[18px]">
              {amount}
            </p>
          </div>

          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-colors group-hover:bg-teal-hover"
            aria-hidden
          >
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function DurationPackages() {
  return (
    <section
      id="duration-packages"
      className="bg-[#fffbf3] py-10 font-sans sm:py-12"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-medium text-teal">Umrah package prices</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Duration Wise Umrah Package Prices
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            Check Umrah package price options for 3, 5, 7, 10, 12, 14, 15, 21 or
            28 days — planned around worship time, flights and Makkah–Madinah
            stay.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DURATION_PACKAGES.map((item) => (
            <DurationCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

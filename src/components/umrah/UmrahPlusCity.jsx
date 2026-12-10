import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { UMRAH_PLUS_CITY } from "@/lib/umrahPage";

export default function UmrahPlusCity() {
  return (
    <section className="bg-white py-8 sm:py-10">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-1.5 text-sm font-medium text-teal">Combined journeys</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Umrah + City Packages from Pakistan
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-muted sm:text-base">
            Pair your Umrah with a short stop in Saudi cities, Qatar or Dubai —
            useful for families who want worship time plus a brief holiday.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {UMRAH_PLUS_CITY.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_2px_12px_rgba(20,45,78,0.08)] transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(20,45,78,0.12)]"
            >
              <div className="relative h-[200px] overflow-hidden sm:h-[220px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  quality={45}
                  loading="lazy"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 inline-flex rounded-md bg-teal px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white">
                  {card.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-5 py-5">
                <h3 className="text-lg font-semibold text-navy transition-colors group-hover:text-teal">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                  {card.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal group-hover:text-teal-hover">
                  {card.cta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.2}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

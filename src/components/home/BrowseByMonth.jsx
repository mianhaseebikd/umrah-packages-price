import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import {
  CALENDAR_MONTHS,
  formatPKR,
  getMonthFromPrice,
} from "@/lib/packages";

export default function BrowseByMonth() {
  return (
    <section id="browse-months" className="bg-white pt-10 pb-6 sm:pt-12 sm:pb-8">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-medium text-teal">Price by month</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Umrah Packages Price by Months
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            Compare starting prices across all 12 months and open packages for
            your preferred travel month.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {CALENDAR_MONTHS.map((item) => {
            const fromPrice = getMonthFromPrice(item.value);

            return (
              <Link
                key={item.value}
                href={`/${item.label.toLowerCase()}-umrah-package`}
                prefetch={false}
                className="card-shadow card-shadow-lift group grid grid-cols-[78px_1fr] items-center gap-3 rounded-[15px] bg-white p-3 text-navy hover:text-navy"
              >
                <div className="relative h-[78px] w-[78px] overflow-hidden rounded-[10px] bg-light-blue">
                  <Image
                    src={item.image}
                    alt={`${item.label} Umrah packages`}
                    fill
                    quality={40}
                    loading="lazy"
                    className="object-cover"
                    sizes="78px"
                  />
                </div>

                <div className="flex min-w-0 flex-col">
                  <h3 className="truncate text-[18px] leading-[1.25] font-bold text-navy transition-colors group-hover:text-teal-hover">
                    {item.label}
                  </h3>
                  <p className="mt-0.5 text-[15px] leading-[1.3] text-[#5b6b7c]">
                    Umrah Packages
                  </p>

                  <div className="mt-2 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[12px] leading-none text-muted">from</p>
                      <p className="mt-1 truncate text-[16px] leading-none font-bold text-teal">
                        {formatPKR(fromPrice)}
                      </p>
                    </div>

                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-colors group-hover:bg-teal-hover"
                      aria-hidden
                    >
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import Container from "@/components/ui/Container";
import PackageCard from "@/components/home/PackageCard";
import SearchForm from "@/components/home/SearchForm";
import UmrahCta from "@/components/umrah/UmrahCta";
import UmrahInquiry from "@/components/umrah/UmrahInquiry";
import GuideFaqs from "@/components/guides/GuideFaqs";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { formatPKR } from "@/lib/packages";
import { searchPostInquiryHtml } from "@/lib/postInquiryContent";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function monthLabel(month) {
  if (!month) return "";
  const key = String(month).slice(-2);
  const index = Number(key) - 1;
  const name = MONTH_NAMES[index] || "";
  const year = String(month).includes("-") ? String(month).slice(0, 4) : "";
  return [name, year].filter(Boolean).join(" ");
}

function travelersLabel(adults, children) {
  const parts = [];
  if (adults > 0) parts.push(`${adults} Adult${adults > 1 ? "s" : ""}`);
  if (children > 0) parts.push(`${children} Child${children > 1 ? "ren" : ""}`);
  return parts.join(", ") || "2 Adults";
}

const SEARCH_FAQS = [
  {
    q: "How does package search work?",
    a: "We match departure city, travel month and package type from your form. If an exact combination is thin, we show the closest useful packages so you can still compare.",
  },
  {
    q: "Why might Standard packages from one city look limited?",
    a: "Inventory depends on published sample listings. Refine month or type, or enquire with your dates for a written quote around that city.",
  },
  {
    q: "Does traveler count change the listed price?",
    a: "Cards show starting per-person prices. Final totals depend on room sharing, children ages and locked airfare for your dates.",
  },
  {
    q: "Can I change filters on this page?",
    a: "Yes. Use Refine search above the listing, then Search Packages again to reload matching cards.",
  },
  {
    q: "What should I confirm after shortlisting?",
    a: "Exact hotel names, night split, room basis and whether return flights are included for your departure city.",
  },
];

export default function SearchResultsPage({ result, travelers }) {
  const { packages, filters, label, exact, total, fromPrice } = result;
  const city = filters.city || "Pakistan";
  const month = monthLabel(filters.month);
  const type = filters.packageType || "All types";
  const people = travelersLabel(travelers.adults, travelers.children);

  const chips = [
    filters.city || null,
    month || null,
    filters.packageType || null,
    people,
  ].filter(Boolean);

  const heroTitle = filters.city
    ? `Umrah Packages from ${filters.city}`
    : "Umrah Package Search Results";

  const introParts = [
    filters.city ? `Departures from ${filters.city}` : "Packages from Pakistan",
    month ? `for ${month}` : null,
    filters.packageType ? `in ${filters.packageType} style` : null,
  ].filter(Boolean);

  const postHtml = searchPostInquiryHtml({
    city: filters.city,
    month,
    packageType: filters.packageType,
  });

  return (
    <>
      <section className="relative w-full px-5 pt-1">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
            <Image
              src="/images/packages/makkah-2.jpg"
              alt={heroTitle}
              fill
              priority
              quality={45}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-navy/78" />
          </div>

          <Container className="relative z-10 py-10 sm:py-12 lg:py-14">
            <div className="mx-auto w-full max-w-3xl text-center text-white">
              <p className="mb-2 text-sm font-semibold tracking-wide text-teal">
                Search results
              </p>
              <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.45rem] lg:leading-[1.28]">
                {heroTitle}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                {introParts.join(" · ")}.{" "}
                {fromPrice ? (
                  <>
                    Starting from{" "}
                    <span className="font-semibold text-teal">
                      {formatPKR(fromPrice)}
                    </span>{" "}
                    per person.
                  </>
                ) : (
                  "Adjust filters to see matching packages."
                )}
              </p>
              {chips.length ? (
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                  {chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[#F3F8FB] py-8 sm:py-10">
        <Container>
          <SearchForm
            compact
            initialCity={filters.city}
            initialMonth={filters.month}
            initialPackageType={filters.packageType}
            initialTravelers={{
              adults: travelers.adults,
              children: travelers.children,
              label: people,
            }}
          />
        </Container>
      </section>

      <section id="packages" className="bg-white py-8 sm:py-10">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-1.5 text-sm font-medium text-teal">Package list</p>
            <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              {exact
                ? `${total} package${total === 1 ? "" : "s"} matched`
                : `${total} package${total === 1 ? "" : "s"} to compare`}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
              {label}
              {!exact && filters.city
                ? " — exact city + month + type stock was limited, so we widened the shortlist."
                : "."}{" "}
              Open any card for hotels, nights and enquiry.
            </p>
          </div>

          {packages.length ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} packageData={pkg} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-center text-sm text-muted">
              No packages found. Try another city, month or package type.
            </p>
          )}
        </Container>
      </section>

      <UmrahCta />
      <GuideFaqs faqs={SEARCH_FAQS} />
      <UmrahInquiry />
      <PostInquiryContent html={postHtml} />
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import ComparePackagePicker from "@/components/compare/ComparePackagePicker";
import ComparisonTable from "@/components/compare/ComparisonTable";
import UmrahInquiry from "@/components/umrah/UmrahInquiry";
import GuideFaqs from "@/components/guides/GuideFaqs";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import Container from "@/components/ui/Container";
import { useCompare } from "@/context/CompareContext";
import { enrichPackages } from "@/lib/packageDetails";
import { formatPKR } from "@/lib/packages";

const COMPARE_FAQS = [
  {
    q: "How do I compare Umrah packages on this page?",
    a: "Search by city, month or package type, add a package, then search again and add another. The side-by-side comparison appears below once two or more packages are selected.",
  },
  {
    q: "How many packages can I compare at once?",
    a: "You can compare up to 4 packages. Remove one from the selected strip if you want to add a different option.",
  },
  {
    q: "Are listed prices final booking prices?",
    a: "No. Cards and comparison rows show starting estimates. Confirm hotels, airfare and room sharing on a written quotation.",
  },
  {
    q: "What should I check in the comparison table?",
    a: "Price, duration, departure city, Makkah/Madinah hotels, walking distance, room sharing, flights and inclusions.",
  },
  {
    q: "Can I enquire about multiple packages together?",
    a: "Yes. Use the enquiry form below and mention the package titles you compared so we can reply with clear options.",
  },
];

const COMPARE_POST_HTML = `
<p>After comparing packages side by side, lock the details that actually change comfort: hotel names, night split, room sharing and whether return flights are included for your city.</p>
<h2>Ready to request a written quote?</h2>
<p>Use the form above with your month, city and passengers. Mention the package titles you shortlisted from this compare page, or continue browsing <a href="/umrah">Umrah packages</a> and <a href="/search">search results</a>.</p>
<blockquote><p>Compare calmly, then book only when hotel names and inclusions are written clearly.</p></blockquote>
`;

export default function ComparePageClient() {
  const { selected, count, max, hydrated, removeCompare, clearCompare } =
    useCompare();
  const packages = enrichPackages(selected);

  return (
    <div className="bg-white">
      <section className="relative w-full px-5 pt-1">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
            <Image
              src="/images/packages/makkah-3.jpg"
              alt="Compare Umrah packages"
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
                Umrah package compare
              </p>
              <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.45rem] lg:leading-[1.28]">
                Compare Umrah Packages Side by Side
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                Search packages, add as many as you need (up to {max}), then review
                price, hotels, flights and inclusions in one theme-matched comparison.
              </p>
            </div>
          </Container>
        </div>
      </section>

      <section className="border-b border-border bg-[#F3F8FB] py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-teal">Selected for compare</p>
              <h2 className="text-xl font-semibold text-navy sm:text-2xl">
                {hydrated ? `${count} of ${max} packages selected` : "Loading..."}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {count < 2
                  ? "Add at least 2 packages to unlock the full side-by-side result below."
                  : "Scroll down to see the comparison table and package details."}
              </p>
            </div>
            {count > 0 ? (
              <button
                type="button"
                onClick={clearCompare}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-border bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                Clear all
              </button>
            ) : null}
          </div>

          {hydrated && count > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {selected.map((pkg) => (
                <div
                  key={pkg.id}
                  className="relative overflow-hidden rounded-2xl border border-border bg-white p-3"
                >
                  <button
                    type="button"
                    onClick={() => removeCompare(pkg.id)}
                    className="absolute top-2 right-2 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-navy shadow-sm"
                    aria-label={`Remove ${pkg.title}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="relative mb-3 h-28 overflow-hidden rounded-xl bg-light-blue">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover"
                      sizes="240px"
                    />
                  </div>
                  <p className="line-clamp-2 text-sm font-semibold text-navy">
                    {pkg.title}
                  </p>
                  <p className="mt-1 text-sm font-bold text-teal">
                    {formatPKR(pkg.pricePerPerson)}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {pkg.departureCity} · {pkg.packageType}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-8 text-center">
              <p className="text-sm text-muted">
                No packages selected yet. Use the search below, then add packages to
                compare.
              </p>
            </div>
          )}
        </Container>
      </section>

      <section className="bg-white py-8 sm:py-10">
        <Container>
          <ComparePackagePicker />
        </Container>
      </section>

      <section id="compare-result" className="bg-[#F3F8FB] py-8 sm:py-12">
        <Container className="space-y-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-1.5 text-sm font-medium text-teal">Comparison result</p>
            <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              Side-by-side package content
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
              Theme-matched comparison of price, hotels, flights, room sharing and
              inclusions for your selected packages.
            </p>
          </div>

          {!hydrated ? (
            <p className="text-center text-sm text-muted">Loading comparison...</p>
          ) : count < 2 ? (
            <div className="rounded-2xl border border-border bg-white px-5 py-10 text-center">
              <p className="text-sm text-muted">
                Select at least <strong>2 packages</strong> above to see the full
                comparison table here.
              </p>
              <Link
                href="/search"
                className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
              >
                Browse search results
              </Link>
            </div>
          ) : (
            <ComparisonTable packages={packages} onRemove={removeCompare} />
          )}
        </Container>
      </section>

      <GuideFaqs faqs={COMPARE_FAQS} />
      <UmrahInquiry />
      <PostInquiryContent html={COMPARE_POST_HTML} />
    </div>
  );
}

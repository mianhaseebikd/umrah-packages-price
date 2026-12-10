"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import CompareSearchForm from "@/components/compare/CompareSearchForm";
import CompareResultsList from "@/components/compare/CompareResultsList";
import CompareBar from "@/components/home/CompareBar";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import Container from "@/components/ui/Container";
import { useCompare } from "@/context/CompareContext";
import {
  DEFAULT_COMPARE_CITY,
  detectCityFromIp,
} from "@/lib/detectCity";
import { enrichPackages } from "@/lib/packageDetails";
import { searchPackages } from "@/lib/packages";
import { COMPARE_POST_INQUIRY_HTML } from "@/lib/postInquiryContent";

const ComparisonTable = dynamic(
  () => import("@/components/compare/ComparisonTable"),
  {
    ssr: false,
    loading: () => (
      <p className="py-8 text-center text-sm text-muted">Loading comparison...</p>
    ),
  },
);

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[240px] bg-white" aria-hidden />,
});

const GuideFaqs = dynamic(() => import("@/components/guides/GuideFaqs"), {
  loading: () => null,
});

const COMPARE_FAQS = [
  {
    q: "How do I compare Umrah packages?",
    a: "Search and add packages from the list. Selected packages appear in the bottom bar. Click Compare Packages to open the side-by-side result.",
  },
  {
    q: "Why do I see packages before searching?",
    a: "We show default packages for your city (detected from location when possible) so the page is useful immediately.",
  },
  {
    q: "How many packages can I compare?",
    a: "Up to 4 packages at a time. Remove one from the bottom bar to add another.",
  },
  {
    q: "Are prices final?",
    a: "No. Listed amounts are starting estimates. Confirm hotels, flights and room sharing on a written quote.",
  },
];

export default function ComparePageClient() {
  const { selected, count, max, hydrated, removeCompare } = useCompare();
  const [city, setCity] = useState(DEFAULT_COMPARE_CITY);
  const [month, setMonth] = useState("");
  const [packageType, setPackageType] = useState("");
  const [query, setQuery] = useState({
    city: DEFAULT_COMPARE_CITY,
    month: "",
    packageType: "",
  });
  const [userSearched, setUserSearched] = useState(false);
  const [ipReady, setIpReady] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const selectionSignature = useMemo(
    () => selected.map((pkg) => pkg.id).join("|"),
    [selected],
  );
  const lastSelectionRef = useRef("");
  const comparedSelectionRef = useRef("");

  useEffect(() => {
    let active = true;
    detectCityFromIp().then((detected) => {
      if (!active) return;
      if (detected && !userSearched) {
        setCity(detected);
        setQuery((prev) => ({ ...prev, city: detected }));
      }
      setIpReady(true);
    });
    return () => {
      active = false;
    };
  }, [userSearched]);

  // After result is open, any add/remove should bring the bottom bar back.
  useEffect(() => {
    if (!hydrated) return;

    if (!lastSelectionRef.current) {
      lastSelectionRef.current = selectionSignature;
      return;
    }

    if (lastSelectionRef.current === selectionSignature) return;
    lastSelectionRef.current = selectionSignature;

    if (count < 2) {
      setShowResult(false);
      comparedSelectionRef.current = "";
      return;
    }

    if (
      showResult &&
      selectionSignature !== comparedSelectionRef.current
    ) {
      setShowResult(false);
    }
  }, [selectionSignature, showResult, count, hydrated]);

  const result = useMemo(
    () =>
      searchPackages({
        city: query.city,
        month: query.month,
        packageType: query.packageType,
      }),
    [query],
  );

  const packages = useMemo(() => result.packages.slice(0, 8), [result.packages]);
  const compared = showResult && count >= 2 ? enrichPackages(selected) : [];
  const showBar = hydrated && count > 0 && !showResult;

  const handleSearch = () => {
    setUserSearched(true);
    setQuery({ city, month, packageType });
  };

  const handleCompare = () => {
    if (count < 2) return;
    comparedSelectionRef.current = selectionSignature;
    setShowResult(true);
    requestAnimationFrame(() => {
      document
        .getElementById("compare-result")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div className={`bg-white ${showBar ? "pb-20" : ""}`}>
      <section className="relative w-full px-5 pt-1">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
            <Image
              src="/images/hero.jpg"
              alt="Compare Umrah packages from Pakistan"
              fill
              priority
              quality={40}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-[center_30%]"
            />
            <div className="absolute inset-0 bg-navy/78" />
          </div>

          <Container className="relative z-10 py-8 pb-12 sm:py-10 sm:pb-14 lg:py-12 lg:pb-16">
            <div className="mx-auto w-full max-w-3xl text-center text-white">
              <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.28]">
                Compare Umrah packages & pick the{" "}
                <span className="text-teal">best option</span>
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                Search by city, month and package type — add packages one by one,
                then tap Compare Packages in the bottom bar.
              </p>
            </div>

            <div className="relative z-20 mx-auto mt-7 w-full max-w-5xl sm:mt-8">
              <CompareSearchForm
                city={city}
                month={month}
                packageType={packageType}
                max={max}
                onCityChange={setCity}
                onMonthChange={setMonth}
                onTypeChange={setPackageType}
                onSearch={handleSearch}
              />
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[#F3F8FB] py-8 sm:py-10">
        <Container>
          <CompareResultsList
            packages={packages}
            title={userSearched ? "Search results" : "Suggested for you"}
            subtitle={
              userSearched
                ? result.label
                : `Showing ${query.city || DEFAULT_COMPARE_CITY} packages${
                    ipReady ? " based on your location" : ""
                  }`
            }
          />
        </Container>
      </section>

      {showResult && count >= 2 ? (
        <section id="compare-result" className="scroll-mt-24 bg-white py-8 sm:py-12">
          <Container className="space-y-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-1.5 text-sm font-medium text-teal">
                Comparison result
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                Side-by-side package content
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
                Price, hotels, flights, room sharing and inclusions for your
                selected packages.
              </p>
            </div>
            <ComparisonTable packages={compared} onRemove={removeCompare} />
          </Container>
        </section>
      ) : null}

      <GuideFaqs faqs={COMPARE_FAQS} />
      <UmrahInquiry />
      <PostInquiryContent
        html={COMPARE_POST_INQUIRY_HTML}
        className="!bg-white !py-5 sm:!py-6"
      />

      {showBar ? <CompareBar onCompare={handleCompare} /> : null}
    </div>
  );
}

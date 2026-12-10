"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import CompareAdvisorChat from "@/components/compare/CompareAdvisorChat";
import ComparisonTable from "@/components/compare/ComparisonTable";
import RecommendationCards from "@/components/compare/RecommendationCards";
import OperatorContact from "@/components/compare/OperatorContact";
import Container from "@/components/ui/Container";
import { useCompare } from "@/context/CompareContext";
import { enrichPackages } from "@/lib/packageDetails";
import { SITE } from "@/lib/constants";

export default function ComparePageClient() {
  const { selected, count, hydrated, removeCompare, clearCompare } = useCompare();
  const packages = enrichPackages(selected);
  const [recommendations, setRecommendations] = useState(null);

  const handleRecommendations = useCallback((next) => {
    setRecommendations(next);
  }, []);

  if (!hydrated) {
    return (
      <section className="bg-white py-16">
        <Container>
          <p className="text-center text-sm text-muted">Loading comparison...</p>
        </Container>
      </section>
    );
  }

  if (count < 2) {
    return (
      <section className="bg-white py-16">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <p className="text-sm font-medium text-teal">Compare packages</p>
            <h1 className="mt-2 text-2xl font-semibold text-navy sm:text-3xl">
              Select at least 2 packages
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted">
              Homepage se packages pe <strong>Add to Compare</strong> click karein.
              Selected packages yahan side-by-side compare hongi.
            </p>
            <Link
              href="/umrah"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
            >
              Browse packages
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <div className="bg-white">
      <section className="border-b border-border bg-[#F3F8FB] py-10 sm:py-12">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal">Side-by-side compare</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                Package Comparison
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted">
                {count} packages selected. Listed prices are estimates — confirm with
                operator. Demo AI advisor helps explain differences.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/umrah"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-white px-4 text-sm font-medium text-navy transition-colors hover:text-teal-hover"
              >
                Add more
              </Link>
              <button
                type="button"
                onClick={clearCompare}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-xl bg-navy px-4 text-sm font-medium text-white"
              >
                Clear all
              </button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-12">
        <Container className="space-y-10">
          <ComparisonTable packages={packages} onRemove={removeCompare} />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-teal">AI package advisor</p>
                <h2 className="mt-1 text-xl font-semibold text-navy sm:text-2xl">
                  Ask Sara about your selection
                </h2>
              </div>
              <CompareAdvisorChat
                packages={packages}
                onRecommendations={handleRecommendations}
              />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-teal">Need help booking?</p>
                <h2 className="mt-1 text-xl font-semibold text-navy sm:text-2xl">
                  Platform inquiry
                </h2>
              </div>
              <OperatorContact
                operator={{
                  agencyName: SITE.name,
                  contactPerson: null,
                  phone: SITE.phone,
                  whatsapp: null,
                  email: SITE.email,
                  note: SITE.contactNote,
                }}
                packageTitle={packages.map((pkg) => pkg.title).join(" vs ")}
              />
              <div className="rounded-2xl bg-light-blue/60 p-4 text-sm leading-6 text-muted">
                Missing fields like baggage or flight timings are shown as{" "}
                <span className="font-medium text-navy">Not listed</span> — AI does not
                invent supplier availability or confirmed prices.
              </div>
            </div>
          </div>

          <RecommendationCards recommendations={recommendations} />
        </Container>
      </section>
    </div>
  );
}

import { Suspense } from "react";
import SearchResultsPage from "@/components/search/SearchResultsPage";
import RouteFallback from "@/components/ui/RouteFallback";
import { searchPackages } from "@/lib/packages";

export const metadata = {
  title: "Search Umrah Packages | UmrahPackagePrice.pk",
  description:
    "Search Umrah packages from Pakistan by departure city, travel month and package type. Compare hotels, flights and starting prices.",
};

async function SearchPageContent({ searchParams }) {
  const params = await searchParams;
  const city = String(params?.city || "").trim();
  const month = String(params?.month || "").trim();
  const packageType = String(params?.type || "").trim();
  const adults = Math.max(1, Number(params?.adults) || 2);
  const children = Math.max(0, Number(params?.children) || 0);

  const result = searchPackages({ city, month, packageType });

  return (
    <SearchResultsPage
      result={result}
      travelers={{ adults, children }}
    />
  );
}

export default function SearchPage({ searchParams }) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <SearchPageContent searchParams={searchParams} />
    </Suspense>
  );
}

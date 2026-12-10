import { Suspense } from "react";
import { notFound } from "next/navigation";
import UmrahCategoryPage from "@/components/umrah/UmrahCategoryPage";
import HotelCategoryPage from "@/components/hotels/HotelCategoryPage";
import RouteFallback from "@/components/ui/RouteFallback";
import { getAllSeoStaticParams, getSeoPage } from "@/lib/seoRoutes";

export function generateStaticParams() {
  return getAllSeoStaticParams();
}

export async function generateMetadata({ params }) {
  const { seoSlug } = await params;
  const page = getSeoPage(seoSlug);
  if (!page?.category) {
    return { title: "Umrah Package | UmrahPackagePrice.pk" };
  }
  return {
    title: `${page.category.heroTitle} | UmrahPackagePrice.pk`,
    description: page.category.description,
  };
}

async function SeoLandingContent({ params }) {
  const { seoSlug } = await params;
  const page = getSeoPage(seoSlug);
  if (!page?.category) notFound();

  if (page.kind === "hotel-category") {
    return <HotelCategoryPage category={page.category} />;
  }

  return <UmrahCategoryPage category={page.category} />;
}

export default function SeoLandingPage({ params }) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <SeoLandingContent params={params} />
    </Suspense>
  );
}

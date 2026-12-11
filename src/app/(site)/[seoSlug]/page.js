import { Suspense } from "react";
import { notFound } from "next/navigation";
import UmrahCategoryPage from "@/components/umrah/UmrahCategoryPage";
import HotelCategoryPage from "@/components/hotels/HotelCategoryPage";
import RouteFallback from "@/components/ui/RouteFallback";
import { getAllSeoStaticParams, getSeoPage } from "@/lib/seoRoutes";
import { getDbLandingBySeoSlug } from "@/lib/dbCatalog";

export function generateStaticParams() {
  return getAllSeoStaticParams();
}

export async function generateMetadata({ params }) {
  const { seoSlug } = await params;
  const category = await getDbLandingBySeoSlug(seoSlug);
  if (!category) {
    return { title: "Umrah Package | UmrahPackagePrice.pk" };
  }
  return {
    title:
      category.seo?.metaTitle ||
      `${category.heroTitle || category.title} | UmrahPackagePrice.pk`,
    description:
      category.seo?.metaDescription ||
      category.shortDescription ||
      category.description,
    keywords: category.seo?.metaKeywords || undefined,
  };
}

async function SeoLandingContent({ params }) {
  const { seoSlug } = await params;
  const category = await getDbLandingBySeoSlug(seoSlug);
  if (!category) notFound();

  const kind =
    category.type === "hotel-category"
      ? "hotel-category"
      : getSeoPage(seoSlug)?.kind || "umrah";

  if (kind === "hotel-category" || category.type === "hotel-category") {
    return <HotelCategoryPage category={category} />;
  }

  return <UmrahCategoryPage category={category} />;
}

export default function SeoLandingPage({ params }) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <SeoLandingContent params={params} />
    </Suspense>
  );
}

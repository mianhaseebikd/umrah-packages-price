import { Suspense } from "react";
import { notFound } from "next/navigation";
import PackageDetailHero from "@/components/packages/PackageDetailHero";
import PackageDetailContent from "@/components/packages/PackageDetailContent";
import PackageWhyChoose from "@/components/packages/PackageWhyChoose";
import UmrahInquiry from "@/components/umrah/UmrahInquiry";
import UmrahMonthContent from "@/components/umrah/UmrahMonthContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import UmrahCategoryContent from "@/components/umrah/UmrahCategoryContent";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import PageContent from "@/components/ui/PageContent";
import RouteFallback from "@/components/ui/RouteFallback";
import { packagePostInquiryHtml } from "@/lib/postInquiryContent";
import { getPackageSlug, UMRAH_PACKAGES } from "@/lib/packages";
import {
  buildPackageDetailFromDb,
  getDbPackageBySlug,
  getDbPackages,
} from "@/lib/dbCatalog";

export async function generateStaticParams() {
  try {
    const pkgs = await getDbPackages({ includeInactive: true });
    return pkgs.map((pkg) => ({
      slug: pkg.slug || getPackageSlug(pkg),
    }));
  } catch {
    return UMRAH_PACKAGES.map((pkg) => ({
      slug: getPackageSlug(pkg),
    }));
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pkg = await getDbPackageBySlug(slug);
  if (!pkg) return { title: "Package | UmrahPackagePrice.pk" };

  return {
    title: pkg.seo?.metaTitle || `${pkg.title} | UmrahPackagePrice.pk`,
    description:
      pkg.seo?.metaDescription ||
      `${pkg.title} — starting from PKR ${Number(pkg.pricePerPerson).toLocaleString("en-PK")} per person. Hotels, flights and clear inclusions from ${pkg.departureCity}.`,
    keywords: pkg.seo?.metaKeywords || undefined,
  };
}

async function PackageDetailContentPage({ params }) {
  const { slug } = await params;
  const pkg = await getDbPackageBySlug(slug);
  if (!pkg) notFound();

  const detail = buildPackageDetailFromDb(pkg);

  return (
    <>
      <PackageDetailHero detail={detail} />
      <PackageDetailContent detail={detail} />
      {detail.contentHtml ? (
        <PageContent html={detail.contentHtml} className="bg-white" />
      ) : null}
      <UmrahCategoryContent category={detail} />
      <UmrahMonthContent />
      <PackageWhyChoose detail={detail} />
      <UmrahCta />
      <GuideFaqs faqs={detail.faqs || []} />
      <UmrahInquiry />
      <PostInquiryContent html={packagePostInquiryHtml(detail)} />
    </>
  );
}

export default function PackageDetailPage({ params }) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <PackageDetailContentPage params={params} />
    </Suspense>
  );
}

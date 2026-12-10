import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";
import TrustPoints from "@/components/home/TrustPoints";
import BrowseByMonth from "@/components/home/BrowseByMonth";
import DurationPackages from "@/components/home/DurationPackages";
import CityPackages from "@/components/home/CityPackages";
import ExplorePackages from "@/components/home/ExplorePackages";
import PackageCategories from "@/components/home/PackageCategories";
import HowItWorks from "@/components/home/HowItWorks";
import GuideFaqs from "@/components/guides/GuideFaqs";
import PageContent from "@/components/ui/PageContent";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import { getCmsPage } from "@/lib/cmsPages";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-light-blue" aria-hidden />,
});

export async function generateMetadata() {
  const page = await getCmsPage("home");
  return {
    title: page.seo?.metaTitle || undefined,
    description: page.seo?.metaDescription || undefined,
    keywords: page.seo?.metaKeywords || undefined,
  };
}

export default async function HomePage() {
  const page = await getCmsPage("home");

  return (
    <>
      <Hero title={page.h1} subtitle={page.shortDescription} />
      <TrustPoints />
      <ExplorePackages />
      <PackageCategories />
      <BrowseByMonth />
      <DurationPackages />
      <CityPackages />
      <HowItWorks />
      {page.description1 ? <PageContent html={page.description1} /> : null}
      <UmrahCta />
      {page.description2 ? (
        <PageContent html={page.description2} className="bg-white" />
      ) : null}
      <GuideFaqs faqs={page.faqs || []} />
      <UmrahInquiry />
      {page.description3 ? (
        <PostInquiryContent html={page.description3} />
      ) : null}
    </>
  );
}

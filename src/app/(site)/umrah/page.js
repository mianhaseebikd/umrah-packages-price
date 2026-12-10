import dynamic from "next/dynamic";
import UmrahHero from "@/components/umrah/UmrahHero";
import UmrahCompareTable from "@/components/umrah/UmrahCompareTable";
import UmrahPackageCards from "@/components/umrah/UmrahPackageCards";
import UmrahPlusCity from "@/components/umrah/UmrahPlusCity";
import UmrahMonths from "@/components/umrah/UmrahMonths";
import UmrahChooseGuide from "@/components/umrah/UmrahChooseGuide";
import GuideFaqs from "@/components/guides/GuideFaqs";
import UmrahCta from "@/components/umrah/UmrahCta";
import HowItWorks from "@/components/home/HowItWorks";
import PageContent from "@/components/ui/PageContent";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { getCmsPage } from "@/lib/cmsPages";
import { UMRAH_PAGE_FAQS } from "@/lib/umrahPage";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-white" aria-hidden />,
});

export async function generateMetadata() {
  const page = await getCmsPage("umrah");
  return {
    title:
      page.seo?.metaTitle ||
      "Umrah Packages from Pakistan | Compare Types, Durations & Prices",
    description: page.seo?.metaDescription || undefined,
    keywords: page.seo?.metaKeywords || undefined,
  };
}

export default async function UmrahPage() {
  const page = await getCmsPage("umrah");
  const faqs = page.faqs?.length ? page.faqs : UMRAH_PAGE_FAQS;

  return (
    <>
      <UmrahHero title={page.h1} subtitle={page.shortDescription} />
      <UmrahCompareTable />
      <UmrahPackageCards />
      <UmrahMonths />
      <UmrahPlusCity />
      <HowItWorks id="how-to-choose" />
      {page.description1 ? <PageContent html={page.description1} /> : null}
      <UmrahChooseGuide />
      <UmrahCta />
      {page.description2 ? (
        <PageContent html={page.description2} className="bg-white" />
      ) : null}
      <GuideFaqs faqs={faqs} />
      <UmrahInquiry />
      {page.description3 ? (
        <PostInquiryContent html={page.description3} />
      ) : null}
    </>
  );
}

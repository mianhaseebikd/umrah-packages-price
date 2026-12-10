import dynamic from "next/dynamic";
import HotelsHero from "@/components/hotels/HotelsHero";
import HotelsCategories from "@/components/hotels/HotelsCategories";
import HotelsGrid from "@/components/hotels/HotelsGrid";
import HotelsChooseGuide from "@/components/hotels/HotelsChooseGuide";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import PageContent from "@/components/ui/PageContent";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { HOTELS } from "@/lib/hotels";
import { getCmsPage } from "@/lib/cmsPages";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-white" aria-hidden />,
});

const HOTELS_FAQS = [
  {
    q: "How should I choose an Umrah hotel?",
    a: "Start with walking distance, then room sharing, then star category. Elders usually benefit from nearer hotels even if the package costs more.",
  },
  {
    q: "Do hotel stars affect Umrah validity?",
    a: "No. Validity depends on rituals. Stars mainly change comfort, service and price.",
  },
  {
    q: "Can I pick different hotels for Makkah and Madinah?",
    a: "Yes. Many packages and custom quotes mix hotel categories across both cities.",
  },
  {
    q: "Are nearer hotels always better?",
    a: "Usually for elders and peak crowds. Still confirm exact distance, shuttle and room type in writing.",
  },
  {
    q: "How do I request a hotel-specific quote?",
    a: "Open the hotel page or use the enquiry form with your month, city, passengers and preferred hotel name.",
  },
  {
    q: "Should I choose hotels before packages?",
    a: "Many families shortlist hotel distance first, then match a package style and departure city around that comfort level.",
  },
];

export async function generateMetadata() {
  const page = await getCmsPage("hotels");
  return {
    title:
      page.seo?.metaTitle ||
      "Umrah Hotels in Makkah & Madinah | UmrahPackagePrice.pk",
    description: page.seo?.metaDescription || undefined,
    keywords: page.seo?.metaKeywords || undefined,
  };
}

export default async function HotelsPage() {
  const page = await getCmsPage("hotels");
  const faqs = page.faqs?.length ? page.faqs : HOTELS_FAQS;

  return (
    <>
      <HotelsHero title={page.h1} description={page.shortDescription} />
      <div id="hotel-categories">
        <HotelsCategories />
      </div>
      <HotelsGrid
        hotels={HOTELS.slice(0, 6)}
        title="Featured Umrah Hotels"
        subtitle="Open a hotel page for distance details, FAQs and enquiry. Browse categories above for more stays."
      />
      {page.description1 ? <PageContent html={page.description1} /> : null}
      <HotelsChooseGuide />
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

import dynamic from "next/dynamic";
import GuidesHero from "@/components/guides/GuidesHero";
import GuidesList from "@/components/guides/GuidesList";
import PageContent from "@/components/ui/PageContent";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import { getCmsPage } from "@/lib/cmsPages";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-light-blue" aria-hidden />,
});

const GUIDES_FAQS = [
  {
    q: "Should I read guides before comparing packages?",
    a: "Yes. Rituals, packing and cost basics make package and hotel comparisons clearer before you enquire.",
  },
  {
    q: "Do guides replace a written quotation?",
    a: "No. Guides prepare you. Always confirm hotels, nights, transport and airfare in writing for your dates.",
  },
  {
    q: "Which guide should first-timers open first?",
    a: "Start with step-by-step Umrah rituals, then packing tips, then browse package styles that match your leave and budget.",
  },
];

export async function generateMetadata() {
  const page = await getCmsPage("guides");
  return {
    title: page.seo?.metaTitle || "Umrah Guides & Articles | UmrahPackagePrice.pk",
    description: page.seo?.metaDescription || undefined,
    keywords: page.seo?.metaKeywords || undefined,
  };
}

export default async function GuidesPage() {
  const page = await getCmsPage("guides");
  const faqs = page.faqs?.length ? page.faqs : GUIDES_FAQS;

  return (
    <>
      <GuidesHero title={page.h1} subtitle={page.shortDescription} />
      <GuidesList />
      {page.description1 ? <PageContent html={page.description1} /> : null}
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

import dynamic from "next/dynamic";
import GuidesHero from "@/components/guides/GuidesHero";
import GuidesList from "@/components/guides/GuidesList";
import PageContent from "@/components/ui/PageContent";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import { GUIDES_HOME_CONTENT_HTML } from "@/lib/pageContent";
import { GUIDES_POST_INQUIRY_HTML } from "@/lib/postInquiryContent";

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

export const metadata = {
  title: "Umrah Guides & Articles | UmrahPackagePrice.pk",
  description:
    "Practical Umrah guides for Pakistani pilgrims — rituals, packing, agencies, and honest package price breakdowns from Pakistan.",
};

export default function GuidesPage() {
  return (
    <>
      <GuidesHero />
      <GuidesList />
      <PageContent html={GUIDES_HOME_CONTENT_HTML} />
      <UmrahCta />
      <GuideFaqs faqs={GUIDES_FAQS} />
      <UmrahInquiry />
      <PostInquiryContent html={GUIDES_POST_INQUIRY_HTML} />
    </>
  );
}

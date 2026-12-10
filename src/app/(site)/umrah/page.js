import dynamic from "next/dynamic";
import UmrahHero from "@/components/umrah/UmrahHero";
import UmrahCompareTable from "@/components/umrah/UmrahCompareTable";
import UmrahPackageCards from "@/components/umrah/UmrahPackageCards";
import UmrahPlusCity from "@/components/umrah/UmrahPlusCity";
import UmrahMonths from "@/components/umrah/UmrahMonths";
import UmrahChooseGuide from "@/components/umrah/UmrahChooseGuide";
import UmrahFaqs from "@/components/umrah/UmrahFaqs";
import UmrahCta from "@/components/umrah/UmrahCta";
import HowItWorks from "@/components/home/HowItWorks";
import PageContent from "@/components/ui/PageContent";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { UMRAH_HOME_CONTENT_HTML } from "@/lib/pageContent";
import { UMRAH_POST_INQUIRY_HTML } from "@/lib/postInquiryContent";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-white" aria-hidden />,
});

export const metadata = {
  title: "Umrah Packages from Pakistan | Compare Types, Durations & Prices",
  description:
    "Compare Umrah package prices from Pakistan by type, duration and city. Economy, 5-star, family, couple, group, Ramadan and December packages with clear starting prices.",
};

export default function UmrahPage() {
  return (
    <>
      <UmrahHero />
      <UmrahCompareTable />
      <UmrahPackageCards />
      <UmrahMonths />
      <UmrahPlusCity />
      <HowItWorks id="how-to-choose" />
      <PageContent html={UMRAH_HOME_CONTENT_HTML} />
      <UmrahChooseGuide />
      <UmrahCta />
      <UmrahFaqs />
      <UmrahInquiry />
      <PostInquiryContent html={UMRAH_POST_INQUIRY_HTML} />
    </>
  );
}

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
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { HOME_FAQS } from "@/lib/homeFaqs";
import { HOME_POST_INQUIRY_HTML } from "@/lib/postInquiryContent";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-light-blue" aria-hidden />,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustPoints />
      <ExplorePackages />
      <PackageCategories />
      <BrowseByMonth />
      <DurationPackages />
      <CityPackages />
      <HowItWorks />
      <GuideFaqs faqs={HOME_FAQS} />
      <UmrahInquiry />
      <PostInquiryContent html={HOME_POST_INQUIRY_HTML} />
    </>
  );
}

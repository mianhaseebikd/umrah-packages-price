import HotelsHero from "@/components/hotels/HotelsHero";
import HotelsGrid from "@/components/hotels/HotelsGrid";
import UmrahCategoryWhy from "@/components/umrah/UmrahCategoryWhy";
import UmrahCategoryContent from "@/components/umrah/UmrahCategoryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import UmrahInquiry from "@/components/umrah/UmrahInquiry";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { categoryPostInquiryHtml } from "@/lib/postInquiryContent";

export default function HotelCategoryPage({ category }) {
  return (
    <>
      <HotelsHero
        eyebrow={category.eyebrow}
        title={category.heroTitle}
        description={category.intro || category.description}
        image={category.image}
      />
      <HotelsGrid
        hotels={category.hotels || []}
        title={category.title}
        subtitle={category.tagline}
      />
      <UmrahCategoryContent category={category} />
      <UmrahCategoryWhy category={category} />
      <UmrahCta />
      <GuideFaqs faqs={category.faqs || []} />
      <UmrahInquiry />
      <PostInquiryContent html={categoryPostInquiryHtml(category)} />
    </>
  );
}

import HotelsHero from "@/components/hotels/HotelsHero";
import HotelsGrid from "@/components/hotels/HotelsGrid";
import UmrahCategoryWhy from "@/components/umrah/UmrahCategoryWhy";
import UmrahCategoryContent from "@/components/umrah/UmrahCategoryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import UmrahInquiry from "@/components/umrah/UmrahInquiry";

export default function HotelCategoryPage({ category }) {
  return (
    <>
      <HotelsHero
        eyebrow={category.eyebrow}
        title={category.heroTitle}
        description={category.intro || category.description}
        image={category.image}
        ctaHref="#hotels-list"
        ctaLabel="View Hotels"
      />
      <HotelsGrid
        hotels={category.hotels || []}
        title={category.title}
        subtitle={category.tagline}
      />
      <UmrahCategoryWhy category={category} />
      <UmrahCategoryContent category={category} />
      <UmrahCta />
      <GuideFaqs faqs={category.faqs || []} />
      <UmrahInquiry />
    </>
  );
}

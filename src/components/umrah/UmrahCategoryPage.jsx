import UmrahCategoryHero from "@/components/umrah/UmrahCategoryHero";
import UmrahCategoryPackages from "@/components/umrah/UmrahCategoryPackages";
import UmrahCategoryWhy from "@/components/umrah/UmrahCategoryWhy";
import UmrahCategoryContent from "@/components/umrah/UmrahCategoryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import UmrahInquiry from "@/components/umrah/UmrahInquiry";

export default function UmrahCategoryPage({ category }) {
  return (
    <>
      <UmrahCategoryHero category={category} />
      <UmrahCategoryPackages category={category} />
      <UmrahCategoryWhy category={category} />
      <UmrahCategoryContent category={category} />
      <UmrahCta />
      <GuideFaqs faqs={category.faqs || []} />
      <UmrahInquiry />
    </>
  );
}

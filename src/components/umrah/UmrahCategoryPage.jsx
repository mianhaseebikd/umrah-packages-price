import UmrahCategoryHero from "@/components/umrah/UmrahCategoryHero";
import UmrahCategoryPackages from "@/components/umrah/UmrahCategoryPackages";
import UmrahCategoryWhy from "@/components/umrah/UmrahCategoryWhy";
import UmrahCategoryContent from "@/components/umrah/UmrahCategoryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import UmrahInquiry from "@/components/umrah/UmrahInquiry";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { categoryPostInquiryHtml } from "@/lib/postInquiryContent";

export default function UmrahCategoryPage({ category }) {
  return (
    <>
      <UmrahCategoryHero category={category} />
      <UmrahCategoryPackages category={category} />
      <UmrahCategoryContent category={category} />
      <UmrahCategoryWhy category={category} />
      <UmrahCta />
      <GuideFaqs faqs={category.faqs || []} />
      <UmrahInquiry />
      <PostInquiryContent html={categoryPostInquiryHtml(category)} />
    </>
  );
}

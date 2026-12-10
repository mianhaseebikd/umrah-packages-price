import { Suspense } from "react";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Container from "@/components/ui/Container";
import GuideDetailHero from "@/components/guides/GuideDetailHero";
import GuideArticleBody from "@/components/guides/GuideArticleBody";
import GuideFaqs from "@/components/guides/GuideFaqs";
import GuideCtaBanner from "@/components/guides/GuideCtaBanner";
import RelatedGuides from "@/components/guides/RelatedGuides";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import RouteFallback from "@/components/ui/RouteFallback";
import { GUIDES } from "@/lib/guides";
import { getGuideArticle } from "@/lib/guideArticles";
import { guidePostInquiryHtml } from "@/lib/postInquiryContent";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-light-blue" aria-hidden />,
});

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) return { title: "Guide | UmrahPackagePrice.pk" };
  return {
    title: `${guide.title} | UmrahPackagePrice.pk`,
    description: guide.excerpt,
  };
}

async function GuideDetailContent({ params }) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();

  const article = getGuideArticle(slug);

  return (
    <>
      <GuideDetailHero guide={guide} />

      <section className="bg-white pt-8 pb-4 sm:pt-10 sm:pb-5">
        <Container>
          <GuideArticleBody article={article} />
        </Container>
      </section>

      {article?.faqs?.length ? <GuideFaqs faqs={article.faqs} /> : null}

      <GuideCtaBanner />
      <UmrahInquiry />
      <PostInquiryContent html={guidePostInquiryHtml(guide)} />
      <RelatedGuides currentSlug={slug} />
    </>
  );
}

export default function GuideDetailPage({ params }) {
  return (
    <Suspense fallback={<RouteFallback />}>
      <GuideDetailContent params={params} />
    </Suspense>
  );
}

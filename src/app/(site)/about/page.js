import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import Container from "@/components/ui/Container";
import PageContent from "@/components/ui/PageContent";
import GuideFaqs from "@/components/guides/GuideFaqs";
import UmrahCta from "@/components/umrah/UmrahCta";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import {
  ABOUT_BEFORE_CTA_HTML,
  ABOUT_CONTENT_HTML,
  ABOUT_FAQS,
} from "@/lib/pageContent";
import { ABOUT_POST_INQUIRY_HTML } from "@/lib/postInquiryContent";
import { SITE } from "@/lib/constants";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-light-blue" aria-hidden />,
});

export const metadata = {
  title: "About Us | UmrahPackagePrice.pk",
  description:
    "Learn how UmrahPackagePrice.pk helps Pakistani pilgrims compare Umrah packages and hotels with clearer distance, pricing and inclusions.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative w-full px-5 pt-1">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
            <Image
              src="/images/packages/makkah-2.jpg"
              alt="About UmrahPackagePrice.pk"
              fill
              priority
              quality={45}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-navy/78" />
          </div>
          <Container className="relative z-10 py-10 sm:py-12 lg:py-14">
            <div className="mx-auto max-w-3xl text-center text-white">
              <p className="mb-2 text-sm font-semibold tracking-wide text-teal">
                About {SITE.shortName}
              </p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.45rem]">
                Clearer Umrah planning for Pakistani pilgrims
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">
                We organise packages, hotels and guides so you can compare
                comfort, distance and price before you enquire.
              </p>
            </div>
          </Container>
        </div>
      </section>

      <PageContent html={ABOUT_CONTENT_HTML} />

      <section className="bg-[#F3F8FB] py-10 sm:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                title: "Umrah packages",
                text: "Compare economy, family, couple, group and seasonal styles.",
                href: "/umrah",
              },
              {
                title: "Hotels",
                text: "Shortlist Makkah and Madinah stays by distance and category.",
                href: "/hotels",
              },
              {
                title: "Guides",
                text: "Read practical rituals, packing and cost articles first.",
                href: "/guides",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="card-shadow rounded-2xl bg-white px-5 py-6 transition-colors hover:text-navy"
              >
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-teal">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <PageContent html={ABOUT_BEFORE_CTA_HTML} className="bg-white" />
      <UmrahCta />
      <GuideFaqs faqs={ABOUT_FAQS} />
      <UmrahInquiry />
      <PostInquiryContent html={ABOUT_POST_INQUIRY_HTML} />
    </>
  );
}

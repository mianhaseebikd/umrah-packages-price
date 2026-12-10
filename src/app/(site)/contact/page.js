import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import PageContent from "@/components/ui/PageContent";
import GuideFaqs from "@/components/guides/GuideFaqs";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import { getCmsPage } from "@/lib/cmsPages";
import { SITE } from "@/lib/constants";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-light-blue" aria-hidden />,
});

export async function generateMetadata() {
  const page = await getCmsPage("contact");
  return {
    title: page.seo?.metaTitle || "Contact Us | UmrahPackagePrice.pk",
    description: page.seo?.metaDescription || undefined,
    keywords: page.seo?.metaKeywords || undefined,
  };
}

export default async function ContactPage() {
  const page = await getCmsPage("contact");

  return (
    <>
      <section className="relative w-full px-5 pt-1">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
            <Image
              src="/images/packages/madinah-1.jpg"
              alt="Contact UmrahPackagePrice.pk"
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
                Contact
              </p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.45rem]">
                {page.h1}
              </h1>
              {page.shortDescription ? (
                <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">
                  {page.shortDescription}
                </p>
              ) : null}
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-10">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <a
              href={`tel:${SITE.phone}`}
              className="card-shadow rounded-2xl bg-light-blue px-5 py-5 text-navy"
            >
              <Phone className="h-5 w-5 text-teal" strokeWidth={2.2} />
              <p className="mt-3 text-sm font-semibold">Phone</p>
              <p className="mt-1 text-sm text-muted">{SITE.phone}</p>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="card-shadow rounded-2xl bg-light-blue px-5 py-5 text-navy"
            >
              <Mail className="h-5 w-5 text-teal" strokeWidth={2.2} />
              <p className="mt-3 text-sm font-semibold">Email</p>
              <p className="mt-1 text-sm text-muted">{SITE.email}</p>
            </a>
            <div className="card-shadow rounded-2xl bg-light-blue px-5 py-5 text-navy">
              <MapPin className="h-5 w-5 text-teal" strokeWidth={2.2} />
              <p className="mt-3 text-sm font-semibold">Office</p>
              <p className="mt-1 text-sm text-muted">Lahore, Pakistan</p>
            </div>
          </div>
          <p className="mt-5 text-center text-sm text-muted">
            Prefer browsing first?{" "}
            <Link
              href="/umrah"
              className="font-semibold text-teal hover:text-teal-hover"
            >
              Umrah packages
            </Link>{" "}
            or{" "}
            <Link
              href="/hotels"
              className="font-semibold text-teal hover:text-teal-hover"
            >
              hotels
            </Link>
            .
          </p>
        </Container>
      </section>

      {page.description1 ? (
        <PageContent html={page.description1} className="bg-white" />
      ) : null}
      <UmrahCta />
      {page.description2 ? (
        <PageContent html={page.description2} className="bg-white" />
      ) : null}
      <GuideFaqs faqs={page.faqs || []} />
      <UmrahInquiry />
      {page.description3 ? (
        <PostInquiryContent html={page.description3} />
      ) : null}
    </>
  );
}

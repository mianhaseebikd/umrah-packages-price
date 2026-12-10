import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import PageContent from "@/components/ui/PageContent";
import GuideFaqs from "@/components/guides/GuideFaqs";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { CONTACT_CONTENT_HTML } from "@/lib/pageContent";
import { CONTACT_FAQS } from "@/lib/homeFaqs";
import { CONTACT_POST_INQUIRY_HTML } from "@/lib/postInquiryContent";
import { SITE } from "@/lib/constants";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[280px] bg-light-blue" aria-hidden />,
});

export const metadata = {
  title: "Contact Us | UmrahPackagePrice.pk",
  description:
    "Contact UmrahPackagePrice.pk for Umrah package and hotel quotations from Pakistan. Share your month, city and passenger details for a clear written quote.",
};

export default function ContactPage() {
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
                Get a clear Umrah quotation
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">
                Share your dates, city and passengers — we help you shortlist
                packages and hotels with written inclusions.
              </p>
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
            <Link href="/umrah" className="font-semibold text-teal hover:text-teal-hover">
              Umrah packages
            </Link>{" "}
            or{" "}
            <Link href="/hotels" className="font-semibold text-teal hover:text-teal-hover">
              hotels
            </Link>
            .
          </p>
        </Container>
      </section>

      <PageContent html={CONTACT_CONTENT_HTML} className="bg-white" />
      <GuideFaqs faqs={CONTACT_FAQS} />
      <UmrahInquiry />
      <PostInquiryContent html={CONTACT_POST_INQUIRY_HTML} />
    </>
  );
}

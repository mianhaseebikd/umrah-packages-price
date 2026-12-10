import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import UmrahCategoryWhy from "@/components/umrah/UmrahCategoryWhy";
import UmrahCategoryContent from "@/components/umrah/UmrahCategoryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import UmrahInquiry from "@/components/umrah/UmrahInquiry";
import { SITE } from "@/lib/constants";

export default function HotelDetailPage({ hotel }) {
  const waNumber = SITE.phone.replace(/[^\d]/g, "");
  const waHref = `https://wa.me/${waNumber || "923000000000"}?text=${encodeURIComponent(
    `Assalamualaikum, I want details for hotel: ${hotel.name}`,
  )}`;

  return (
    <>
      <section className="relative w-full px-5 pt-1">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
            <Image
              src={hotel.image}
              alt={hotel.heroTitle}
              fill
              priority
              quality={45}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-navy/78" />
          </div>

          <Container className="relative z-10 py-10 sm:py-12 lg:py-14">
            <div className="mx-auto w-full max-w-3xl text-center text-white">
              <p className="mb-2 text-sm font-semibold tracking-wide text-teal">
                {hotel.eyebrow}
              </p>
              <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.45rem] lg:leading-[1.28]">
                {hotel.heroTitle}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                {hotel.intro}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-white/90">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                  <Star className="h-3.5 w-3.5 fill-teal text-teal" strokeWidth={0} />
                  {hotel.stars} Star
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-teal" strokeWidth={2.2} />
                  {hotel.city}
                </span>
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="#inquiry"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
                >
                  Request Quote
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                  WhatsApp
                </a>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-10">
        <Container>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {hotel.highlights.map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-light-blue px-4 py-4 text-center text-sm font-semibold text-navy"
              >
                {item}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <UmrahCategoryWhy category={hotel} />
      <UmrahCategoryContent category={hotel} />
      <UmrahCta />
      <GuideFaqs faqs={hotel.faqs || []} />
      <div id="inquiry">
        <UmrahInquiry />
      </div>
    </>
  );
}

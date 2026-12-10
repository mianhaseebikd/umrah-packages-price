import dynamic from "next/dynamic";
import Image from "next/image";
import { MapPin, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import UmrahCategoryWhy from "@/components/umrah/UmrahCategoryWhy";
import UmrahCategoryContent from "@/components/umrah/UmrahCategoryContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import GuideFaqs from "@/components/guides/GuideFaqs";
import HotelGallery from "@/components/hotels/HotelGallery";
import PostInquiryContent from "@/components/ui/PostInquiryContent";
import { hotelPostInquiryHtml } from "@/lib/postInquiryContent";

const UmrahInquiry = dynamic(() => import("@/components/umrah/UmrahInquiry"), {
  loading: () => <div className="min-h-[260px] bg-light-blue" aria-hidden />,
});

export default function HotelDetailPage({ hotel }) {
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
              quality={40}
              sizes="(max-width: 768px) 100vw, 1200px"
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

      <HotelGallery images={hotel.gallery || []} hotelName={hotel.name} />
      <UmrahCategoryContent category={hotel} />
      <UmrahCategoryWhy category={hotel} />
      <UmrahCta />
      <GuideFaqs faqs={hotel.faqs || []} />
      <UmrahInquiry />
      <PostInquiryContent html={hotelPostInquiryHtml(hotel)} />
    </>
  );
}

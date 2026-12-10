import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function UmrahChooseGuide() {
  return (
    <section className="bg-white py-8 sm:py-10">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative min-h-[260px] overflow-hidden rounded-2xl bg-light-blue sm:min-h-[340px]">
            <Image
              src="/images/packages/umrah-timing.jpg"
              alt="Makkah clock tower and Masjid al-Haram"
              fill
              quality={40}
              loading="lazy"
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>

          <div className="blog-content !mt-0 text-left">
            <h2>How to Choose the Right Umrah Package from Pakistan</h2>
            <p>
              Start with your hotel preference and trip length. Economy packages
              keep costs lower, while 5-star options usually mean shorter walks
              to Haram. Families and couples should check room basis and sharing
              carefully before comparing prices.
            </p>
            <p>
              Published starting prices cover visa, hotels and Saudi transport
              unless a package clearly includes flights. Always confirm Makkah
              and Madinah nights, transport type and departure city, then request
              a written quote for your travel dates.
            </p>
            <p>
              If you are travelling in Ramadan or December, expect higher demand
              and earlier booking. Shortlist{" "}
              <Link href="/umrah/category/family">family</Link> or{" "}
              <Link href="/hotels">hotel distance</Link> first when elders are
              travelling, then compare inclusions line by line.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import { SITE } from "@/lib/constants";
import { formatPKR } from "@/lib/packages";

export default function PackageDetailHero({ detail }) {
  const waNumber = SITE.phone.replace(/[^\d]/g, "");
  const waHref = `https://wa.me/${waNumber || "923000000000"}?text=${encodeURIComponent(
    `Assalamualaikum, I want details for: ${detail.title}`,
  )}`;

  return (
    <section className="relative w-full px-5 pt-1">
      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
          <Image
            src={detail.image || "/images/packages/makkah-2.jpg"}
            alt={detail.title}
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
              {detail.badge} · from {detail.departureCity}
            </p>
            <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.45rem] lg:leading-[1.28]">
              {detail.title}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              {detail.tagline} Starting from{" "}
              <span className="font-semibold text-teal">
                {formatPKR(detail.pricePerPerson)}
              </span>{" "}
              per person.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
              >
                Book This Package
              </a>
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
  );
}

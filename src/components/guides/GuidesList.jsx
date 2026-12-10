import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { GUIDES } from "@/lib/guides";

export default function GuidesList() {
  return (
    <section id="guides-list" className="bg-white py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-1.5 text-sm font-semibold tracking-wide text-teal">
            Authentic Umrah guides
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-[1.85rem]">
            Read Before You Compare Prices
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-muted sm:text-[15px]">
            Clear articles on rituals, timing, packing and costs — so you can
            shortlist Umrah packages from Pakistan with confidence.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(20,45,78,0.1)] transition-shadow duration-200 hover:shadow-[0_6px_20px_rgba(20,45,78,0.14)]"
            >
              <Link
                href={`/guides/${guide.slug}`}
                prefetch={false}
                className="relative block aspect-[16/10] overflow-hidden bg-light-blue"
              >
                <Image
                  src={guide.image}
                  alt={guide.title}
                  fill
                  quality={40}
                  loading="lazy"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white">
                  {guide.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col px-4 pt-4 pb-5">
                <h3 className="min-h-[2.7em] text-[15px] leading-snug font-bold text-navy transition-colors group-hover:text-teal sm:text-[16px]">
                  <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-6 text-muted">
                  {guide.excerpt}
                </p>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal transition-colors hover:text-teal-hover"
                >
                  Read guide
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

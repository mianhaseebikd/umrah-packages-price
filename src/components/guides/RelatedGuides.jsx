import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { GUIDES } from "@/lib/guides";

export default function RelatedGuides({ currentSlug }) {
  const related = GUIDES.filter((guide) => guide.slug !== currentSlug).slice(
    0,
    4,
  );

  if (!related.length) return null;

  return (
    <section className="bg-white py-10 sm:py-12">
      <Container>
        <div className="mb-6 text-left sm:mb-8">
          <p className="mb-1.5 text-sm font-semibold tracking-wide text-teal">
            Keep reading
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-[1.75rem]">
            Related Guides
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((guide) => (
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
              </Link>
              <div className="flex flex-1 flex-col px-4 pt-4 pb-5">
                <h3 className="min-h-[2.7em] text-[15px] leading-snug font-bold text-navy transition-colors group-hover:text-teal sm:text-[16px]">
                  <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                </h3>
                <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-muted">
                  {guide.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

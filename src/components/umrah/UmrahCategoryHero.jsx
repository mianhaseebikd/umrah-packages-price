import Image from "next/image";
import Container from "@/components/ui/Container";
import { formatPKR } from "@/lib/packages";

export default function UmrahCategoryHero({ category }) {
  return (
    <section className="relative w-full px-5 pt-1">
      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
          <Image
            src={category.image || "/images/packages/makkah-2.jpg"}
            alt={category.heroTitle}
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
              {category.eyebrow}
            </p>
            <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.45rem] lg:leading-[1.28]">
              {category.heroTitle}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              {category.intro || category.description} Starting from{" "}
              <span className="font-semibold text-teal">
                {formatPKR(category.fromPrice)}
              </span>{" "}
              per person.
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}

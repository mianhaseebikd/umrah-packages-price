import Image from "next/image";
import Container from "@/components/ui/Container";

export default function GuidesHero() {
  return (
    <section className="relative w-full px-5 pt-1">
      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
          <Image
            src="/images/packages/makkah-2.jpg"
            alt="Umrah guides and package price knowledge hub"
            fill
            priority
            quality={45}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-navy/78" />
        </div>

        <Container className="relative z-10 py-12 sm:py-14 lg:py-16">
          <div className="mx-auto w-full max-w-3xl text-center text-white">
            <p className="mb-2 text-sm font-semibold tracking-wide text-teal">
              Umrah Knowledge Hub
            </p>
            <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.28]">
              Umrah Guides &amp; Articles
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Practical, honest guides covering everything from how to perform
              Umrah step by step, to choosing the right travel agency in
              Pakistan — with clear focus on{" "}
              <span className="font-semibold text-teal">real package prices</span>{" "}
              and what you will actually pay.
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}

import Image from "next/image";
import Container from "@/components/ui/Container";
import SearchForm from "@/components/home/SearchForm";

export default function Hero({
  title = "Find Umrah packages & get the best price for your journey",
  subtitle = "Browse packages by month, duration and departure city — with clear hotel, flight and sharing details.",
}) {
  const highlight = "best price";
  const parts = String(title).split(new RegExp(`(${highlight})`, "i"));

  return (
    <section className="relative w-full px-5 pt-1">
      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
          <Image
            src="/images/hero.jpg"
            alt="Masjid al-Haram in Makkah during Umrah"
            fill
            priority
            quality={45}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-navy/78" />
        </div>

        <Container className="relative z-10 py-8 pb-12 sm:py-10 sm:pb-14 lg:py-12 lg:pb-16">
          <div className="mx-auto w-full max-w-3xl text-center text-white">
            <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.28]">
              {parts.map((part, idx) =>
                part.toLowerCase() === highlight ? (
                  <span key={idx} className="text-teal">
                    {part}
                  </span>
                ) : (
                  <span key={idx}>{part}</span>
                ),
              )}
            </h1>

            {subtitle ? (
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                {subtitle}
              </p>
            ) : null}
          </div>

          <div className="relative z-20 mx-auto mt-7 w-full max-w-5xl sm:mt-8">
            <SearchForm />
          </div>
        </Container>
      </div>
    </section>
  );
}

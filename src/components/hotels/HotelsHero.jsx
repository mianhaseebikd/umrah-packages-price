import Image from "next/image";
import Container from "@/components/ui/Container";

export default function HotelsHero({
  eyebrow = "Umrah hotels",
  title = "Umrah Hotels in Makkah & Madinah",
  description = "Compare 3 star, 4 star, 5 star and luxury hotels by distance, comfort and package fit — then request a written quote for your dates.",
  image = "/images/packages/hotel-1.jpg",
}) {
  return (
    <section className="relative w-full px-5 pt-1">
      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
          <Image
            src={image}
            alt={title}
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
              {eyebrow}
            </p>
            <h1 className="text-3xl leading-[1.25] font-semibold tracking-tight sm:text-4xl lg:text-[2.45rem] lg:leading-[1.28]">
              {title}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              {description}
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}

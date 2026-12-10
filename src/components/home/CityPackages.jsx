import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { CITY_PACKAGES } from "@/lib/homeSections";

export default function CityPackages() {
  return (
    <section id="city-packages" className="bg-white py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-1.5 text-sm font-medium text-teal">City wise prices</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Umrah Package Price from Cities in Pakistan
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            Explore Umrah package price options by departure city across Pakistan.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CITY_PACKAGES.map((item) => (
            <Link
              key={item.id}
              href={`/${item.id}-umrah-package`}
              prefetch={false}
              className="group overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(20,45,78,0.1)] transition-shadow duration-200 hover:shadow-[0_6px_20px_rgba(20,45,78,0.14)]"
            >
              <div className="relative h-[168px] overflow-hidden sm:h-[180px]">
                <Image
                  src={item.image}
                  alt={`${item.city}, Pakistan`}
                  fill
                  quality={45}
                  loading="lazy"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="flex min-h-[88px] items-center justify-center px-4 py-5 text-center">
                <h3 className="text-[15px] leading-snug font-bold text-navy transition-colors group-hover:text-teal sm:text-[16px]">
                  Umrah Package Price
                  <br />
                  from {item.city}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

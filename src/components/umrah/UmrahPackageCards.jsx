import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { UMRAH_PACKAGES } from "@/lib/umrahPage";

export default function UmrahPackageCards() {
  return (
    <section id="packages" className="bg-white py-8 sm:py-10">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-1.5 text-sm font-semibold tracking-wide text-teal">
            Package catalogue
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-[1.85rem]">
            Umrah Package Types from Pakistan
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-muted sm:text-[15px]">
            Choose economy, 5-star, family, couple, group, Ramadan or December
            options — then open a package page for nights, hotels and quote
            details.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {UMRAH_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              id={pkg.id}
              className="group flex scroll-mt-28 flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(20,45,78,0.1)] transition-shadow duration-200 hover:shadow-[0_6px_20px_rgba(20,45,78,0.14)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-light-blue">
                <Image
                  src={pkg.image}
                  alt={pkg.seoTitle}
                  fill
                  quality={45}
                  loading="lazy"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                />
              </div>

              <div className="flex flex-1 flex-col px-4 pt-4 pb-5">
                <h3 className="text-[16px] font-bold tracking-tight text-navy transition-colors group-hover:text-teal">
                  {pkg.title}
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-6 text-muted">
                  {pkg.description}
                </p>
                <div className="mt-4 border-t border-border pt-3">
                  <p className="text-xl font-bold text-navy">
                    {pkg.price === "Quote" ? (
                      pkg.price
                    ) : (
                      <>
                        <span className="text-sm font-semibold text-muted">
                          PKR{" "}
                        </span>
                        {pkg.price}
                      </>
                    )}
                  </p>
                  <p className="mt-0.5 text-[12px] text-muted">{pkg.priceNote}</p>
                </div>
                <Link
                  href={pkg.href}
                  className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-teal px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
                >
                  View Package
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

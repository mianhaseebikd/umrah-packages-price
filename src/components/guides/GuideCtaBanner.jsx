import Image from "next/image";
import Link from "next/link";
import { Plane } from "lucide-react";
import Container from "@/components/ui/Container";

export default function GuideCtaBanner() {
  return (
    <section className="bg-white py-2 sm:py-3">
      <Container>
        <div className="relative overflow-hidden rounded-[22px] bg-navy shadow-[0_10px_32px_rgba(20,45,78,0.16)]">
          <div className="grid min-h-[190px] grid-cols-1 lg:grid-cols-[0.9fr_1.2fr]">
            <div className="relative min-h-[180px] lg:min-h-full">
              <Image
                  src="/images/packages/madinah-1.jpg"
                  alt="Masjid Nabawi Madinah"
                fill
                quality={50}
                loading="lazy"
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 420px"
              />
              <div className="absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-r from-transparent via-navy/40 to-navy lg:block" />
              <div
                aria-hidden
                className="absolute top-0 right-[-1px] hidden h-full w-20 bg-navy lg:block"
                style={{ clipPath: "ellipse(100% 72% at 100% 50%)" }}
              />
            </div>

            <div className="relative flex flex-col justify-center gap-5 px-6 py-8 text-left sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pr-10">
              <div
                className="pointer-events-none absolute inset-0 z-0 opacity-[0.1]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 18% 20%, #20bfa9 0, transparent 42%), radial-gradient(circle at 85% 80%, #d4a017 0, transparent 38%)",
                }}
              />
              <div className="relative z-10 max-w-xl text-left">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                  Ready to Perform Umrah?
                </h2>
                <p className="mt-2 text-sm leading-6 text-white/80 sm:text-[15px]">
                  Compare Umrah package prices by month, duration and city —
                  then take the first step toward a blessed journey.
                </p>
              </div>

              <Link
                href="#umrah-inquiry"
                className="relative z-20 inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-teal px-6 text-sm font-bold text-white transition-colors hover:bg-teal-hover hover:text-white lg:self-center"
              >
                Book Now
                <Plane className="h-4 w-4" strokeWidth={2.2} />
              </Link>

              <div
                aria-hidden
                className="pointer-events-none absolute right-[-30px] bottom-[-40px] z-0 h-36 w-36 rounded-full border-[14px] border-teal/25"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute right-[-10px] bottom-[-20px] z-0 h-24 w-24 rounded-full border-[10px] border-gold/30"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

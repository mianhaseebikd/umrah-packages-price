"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import Container from "@/components/ui/Container";

export default function HotelGallery({ images = [], hotelName = "Hotel" }) {
  const titleId = useId();
  const [active, setActive] = useState(null);
  const list = images.slice(0, 6);

  useEffect(() => {
    if (active === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null ? null : (current + 1) % list.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null ? null : (current - 1 + list.length) % list.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active, list.length]);

  if (!list.length) return null;

  const current = active === null ? null : list[active];

  return (
    <>
      <section className="bg-white py-8 sm:py-10">
        <Container>
          <div className="mb-5 max-w-2xl text-left">
            <p className="mb-1.5 text-sm font-medium text-teal">Hotel gallery</p>
            <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              {hotelName} photos
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
              Preview rooms and surroundings — tap any image for a larger view.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {list.map((src, index) => (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() => setActive(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-light-blue text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                aria-label={`Open ${hotelName} photo ${index + 1}`}
              >
                <Image
                  src={src}
                  alt={`${hotelName} gallery image ${index + 1}`}
                  fill
                  quality={45}
                  loading={index < 2 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 360px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-navy/0 transition-colors group-hover:bg-navy/10" />
              </button>
            ))}
          </div>
        </Container>
      </section>

      {current ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/35 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-xl bg-white p-2 shadow-[0_18px_50px_rgba(20,45,78,0.22)] sm:p-3"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute -top-3 -right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e11d48] text-white shadow-md transition-colors hover:bg-[#be123c] sm:-top-4 sm:-right-4"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" strokeWidth={2.4} />
            </button>

            <div className="relative overflow-hidden rounded-lg bg-[#f3f6f8]">
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
                <Image
                  src={current}
                  alt={`${hotelName} enlarged photo ${active + 1}`}
                  fill
                  quality={60}
                  priority
                  sizes="(max-width: 1280px) 100vw, 1100px"
                  className="object-cover"
                />

                <div
                  id={titleId}
                  className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/55 px-2.5 py-1.5 text-[12px] font-semibold text-white"
                >
                  <Camera className="h-3.5 w-3.5" strokeWidth={2.2} />
                  {active + 1} / {list.length}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActive((currentIndex) =>
                      (currentIndex - 1 + list.length) % list.length,
                    )
                  }
                  className="absolute top-1/2 left-3 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65 sm:left-4"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={2.4} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActive((currentIndex) => (currentIndex + 1) % list.length)
                  }
                  className="absolute top-1/2 right-3 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65 sm:right-4"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={2.4} />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 bg-white px-3 pt-3">
                {list.map((_, index) => (
                  <button
                    key={`dot-${index}`}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Go to photo ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      index === active
                        ? "w-5 bg-teal"
                        : "w-1.5 bg-border hover:bg-muted"
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-2 overflow-x-auto px-3 pt-3 pb-3">
                {list.map((src, index) => {
                  const isActive = index === active;
                  return (
                    <button
                      key={`thumb-${src}-${index}`}
                      type="button"
                      onClick={() => setActive(index)}
                      className={`relative h-16 w-[88px] shrink-0 overflow-hidden rounded-md border-2 transition-colors sm:h-[72px] sm:w-[100px] ${
                        isActive
                          ? "border-teal"
                          : "border-transparent hover:border-border"
                      }`}
                      aria-label={`Show photo ${index + 1}`}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        quality={40}
                        sizes="100px"
                        className="object-cover"
                      />
                      {isActive ? (
                        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-teal" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

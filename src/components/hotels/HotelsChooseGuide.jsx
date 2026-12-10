import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function HotelsChooseGuide() {
  return (
    <section className="bg-white py-8 sm:py-10">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative min-h-[260px] overflow-hidden rounded-2xl bg-light-blue sm:min-h-[340px]">
            <Image
              src="/images/packages/hotel-1.jpg"
              alt="Umrah hotel stay near Haram"
              fill
              quality={40}
              loading="lazy"
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>

          <div className="blog-content !mt-0 text-left">
            <h2>How to Choose the Right Umrah Hotel</h2>
            <p>
              Begin with walking distance, then room sharing, then star category.
              Elders and first-timers usually benefit from nearer Makkah or
              Madinah hotels even when the package costs a little more.
            </p>
            <p>
              Compare 3 star, 4 star, 5 star and luxury options against your
              family size. Quad or triple rooms suit groups; double rooms suit
              couples. Confirm shuttle plans if the hotel is not walking
              distance.
            </p>
            <p>
              After shortlisting hotels, match them with{" "}
              <Link href="/umrah">Umrah packages</Link> or open{" "}
              <Link href="/hotels/category/makkah">Makkah hotels</Link> for a
              tighter list. Always ask for hotel names in writing before you
              pay.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

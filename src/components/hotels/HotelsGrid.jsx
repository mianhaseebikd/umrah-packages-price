import Container from "@/components/ui/Container";
import HotelCard from "@/components/hotels/HotelCard";

export default function HotelsGrid({
  hotels = [],
  title = "Featured Umrah Hotels",
  subtitle = "Open a hotel page for distance details, FAQs and enquiry.",
  id = "hotels-list",
}) {
  if (!hotels.length) return null;

  return (
    <section id={id} className="bg-[#F3F8FB] py-10 sm:py-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-1.5 text-sm font-medium text-teal">Hotel list</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.slug} hotel={hotel} />
          ))}
        </div>
      </Container>
    </section>
  );
}

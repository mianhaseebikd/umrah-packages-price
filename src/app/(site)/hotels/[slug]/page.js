import { Suspense } from "react";
import { notFound } from "next/navigation";
import HotelDetailPage from "@/components/hotels/HotelDetailPage";
import RouteFallback from "@/components/ui/RouteFallback";
import { HOTELS, getHotelBySlug } from "@/lib/hotels";

export function generateStaticParams() {
  return HOTELS.map((hotel) => ({ slug: hotel.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) return { title: "Hotel | UmrahPackagePrice.pk" };
  return {
    title: `${hotel.name} Umrah Hotel | UmrahPackagePrice.pk`,
    description: hotel.description,
  };
}

async function HotelPageContent({ params }) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) notFound();
  return <HotelDetailPage hotel={hotel} />;
}

export default function HotelPage({ params }) {
  return (
    <Suspense fallback={<RouteFallback variant="hotel" />}>
      <HotelPageContent params={params} />
    </Suspense>
  );
}

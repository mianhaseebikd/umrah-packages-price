import { notFound } from "next/navigation";
import HotelDetailPage from "@/components/hotels/HotelDetailPage";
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

export default async function HotelPage({ params }) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);
  if (!hotel) notFound();
  return <HotelDetailPage hotel={hotel} />;
}

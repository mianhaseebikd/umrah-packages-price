import { Suspense } from "react";
import { notFound } from "next/navigation";
import HotelDetailPage from "@/components/hotels/HotelDetailPage";
import RouteFallback from "@/components/ui/RouteFallback";
import { HOTELS } from "@/lib/hotels";
import { getDbHotelBySlug, getDbHotels } from "@/lib/dbCatalog";

export async function generateStaticParams() {
  try {
    const hotels = await getDbHotels({ includeInactive: true });
    return hotels.map((hotel) => ({ slug: hotel.slug }));
  } catch {
    return HOTELS.map((hotel) => ({ slug: hotel.slug }));
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const hotel = await getDbHotelBySlug(slug);
  if (!hotel) return { title: "Hotel | UmrahPackagePrice.pk" };
  return {
    title:
      hotel.seo?.metaTitle ||
      `${hotel.name} Umrah Hotel | UmrahPackagePrice.pk`,
    description: hotel.seo?.metaDescription || hotel.description,
    keywords: hotel.seo?.metaKeywords || undefined,
  };
}

async function HotelPageContent({ params }) {
  const { slug } = await params;
  const hotel = await getDbHotelBySlug(slug);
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

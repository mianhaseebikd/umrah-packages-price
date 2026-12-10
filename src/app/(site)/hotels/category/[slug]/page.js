import { notFound } from "next/navigation";
import HotelCategoryPage from "@/components/hotels/HotelCategoryPage";
import { HOTEL_CATEGORIES, getHotelCategory } from "@/lib/hotels";

export function generateStaticParams() {
  return HOTEL_CATEGORIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getHotelCategory(slug);
  if (!category) return { title: "Hotel Category | UmrahPackagePrice.pk" };
  return {
    title: `${category.heroTitle} | UmrahPackagePrice.pk`,
    description: category.description,
  };
}

export default async function HotelCategoryRoute({ params }) {
  const { slug } = await params;
  const category = getHotelCategory(slug);
  if (!category) notFound();
  return <HotelCategoryPage category={category} />;
}

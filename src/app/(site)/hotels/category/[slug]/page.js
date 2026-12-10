import { notFound, permanentRedirect } from "next/navigation";
import { getHotelCategory } from "@/lib/hotels";

export const instant = false;

export default async function LegacyHotelCategoryRedirect({ params }) {
  const { slug } = await params;
  const category = getHotelCategory(slug);
  if (!category?.href) notFound();
  permanentRedirect(category.href);
}

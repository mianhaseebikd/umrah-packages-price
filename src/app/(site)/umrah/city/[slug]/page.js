import { notFound, permanentRedirect } from "next/navigation";
import { getCityCategory } from "@/lib/umrahCategories";

export const instant = false;

export default async function LegacyCityRedirect({ params }) {
  const { slug } = await params;
  const category = getCityCategory(slug);
  if (!category?.href) notFound();
  permanentRedirect(category.href);
}

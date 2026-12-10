import { notFound, permanentRedirect } from "next/navigation";
import { getStarCategory, getStyleCategory } from "@/lib/umrahCategories";

export const instant = false;

export default async function LegacyStarRedirect({ params }) {
  const { slug } = await params;
  const category = getStyleCategory(slug) || getStarCategory(slug);
  if (!category?.href) notFound();
  permanentRedirect(category.href);
}

import { notFound, permanentRedirect } from "next/navigation";
import { getStyleCategory } from "@/lib/umrahCategories";

export const instant = false;

export default async function LegacyUmrahCategoryRedirect({ params }) {
  const { slug } = await params;
  const category = getStyleCategory(slug);
  if (!category?.href) notFound();
  permanentRedirect(category.href);
}

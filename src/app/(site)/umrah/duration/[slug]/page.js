import { notFound, permanentRedirect } from "next/navigation";
import { getDurationCategory } from "@/lib/umrahCategories";

export const instant = false;

export default async function LegacyDurationRedirect({ params }) {
  const { slug } = await params;
  const category = getDurationCategory(slug);
  if (!category?.href) notFound();
  permanentRedirect(category.href);
}

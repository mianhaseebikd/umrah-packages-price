import { notFound, permanentRedirect } from "next/navigation";
import { getMonthCategory } from "@/lib/umrahCategories";

export const instant = false;

export default async function LegacyMonthRedirect({ params }) {
  const { slug } = await params;
  const category = getMonthCategory(slug);
  if (!category?.href) notFound();
  permanentRedirect(category.href);
}

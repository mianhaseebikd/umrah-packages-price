import { notFound } from "next/navigation";
import UmrahCategoryPage from "@/components/umrah/UmrahCategoryPage";
import {
  DURATION_CATEGORIES,
  getDurationCategory,
} from "@/lib/umrahCategories";

export function generateStaticParams() {
  return DURATION_CATEGORIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getDurationCategory(slug);
  if (!category) return { title: "Duration Umrah | UmrahPackagePrice.pk" };
  return {
    title: `${category.heroTitle} | UmrahPackagePrice.pk`,
    description: category.description,
  };
}

export default async function DurationUmrahPage({ params }) {
  const { slug } = await params;
  const category = getDurationCategory(slug);
  if (!category) notFound();
  return <UmrahCategoryPage category={category} />;
}

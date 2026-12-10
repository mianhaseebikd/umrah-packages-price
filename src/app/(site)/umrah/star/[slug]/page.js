import { notFound } from "next/navigation";
import UmrahCategoryPage from "@/components/umrah/UmrahCategoryPage";
import { STAR_CATEGORIES, getStarCategory } from "@/lib/umrahCategories";

export function generateStaticParams() {
  return STAR_CATEGORIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getStarCategory(slug);
  if (!category) return { title: "Star Umrah | UmrahPackagePrice.pk" };
  return {
    title: `${category.heroTitle} | UmrahPackagePrice.pk`,
    description: category.description,
  };
}

export default async function StarUmrahPage({ params }) {
  const { slug } = await params;
  const category = getStarCategory(slug);
  if (!category) notFound();
  return <UmrahCategoryPage category={category} />;
}

import { notFound } from "next/navigation";
import UmrahCategoryPage from "@/components/umrah/UmrahCategoryPage";
import {
  STYLE_CATEGORIES,
  getStyleCategory,
} from "@/lib/umrahCategories";

export function generateStaticParams() {
  return STYLE_CATEGORIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getStyleCategory(slug);
  if (!category) return { title: "Umrah Category | UmrahPackagePrice.pk" };
  return {
    title: `${category.heroTitle} | UmrahPackagePrice.pk`,
    description: category.description,
  };
}

export default async function UmrahStyleCategoryPage({ params }) {
  const { slug } = await params;
  const category = getStyleCategory(slug);
  if (!category) notFound();
  return <UmrahCategoryPage category={category} />;
}

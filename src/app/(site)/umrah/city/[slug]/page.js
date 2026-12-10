import { notFound } from "next/navigation";
import UmrahCategoryPage from "@/components/umrah/UmrahCategoryPage";
import { CITY_CATEGORIES, getCityCategory } from "@/lib/umrahCategories";

export function generateStaticParams() {
  return CITY_CATEGORIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCityCategory(slug);
  if (!category) return { title: "City Umrah | UmrahPackagePrice.pk" };
  return {
    title: `${category.heroTitle} | UmrahPackagePrice.pk`,
    description: category.description,
  };
}

export default async function CityUmrahPage({ params }) {
  const { slug } = await params;
  const category = getCityCategory(slug);
  if (!category) notFound();
  return <UmrahCategoryPage category={category} />;
}

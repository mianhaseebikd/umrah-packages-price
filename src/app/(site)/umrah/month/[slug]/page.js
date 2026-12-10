import { notFound } from "next/navigation";
import UmrahCategoryPage from "@/components/umrah/UmrahCategoryPage";
import { MONTH_CATEGORIES, getMonthCategory } from "@/lib/umrahCategories";

export function generateStaticParams() {
  return MONTH_CATEGORIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getMonthCategory(slug);
  if (!category) return { title: "Month Umrah | UmrahPackagePrice.pk" };
  return {
    title: `${category.heroTitle} | UmrahPackagePrice.pk`,
    description: category.description,
  };
}

export default async function MonthUmrahPage({ params }) {
  const { slug } = await params;
  const category = getMonthCategory(slug);
  if (!category) notFound();
  return <UmrahCategoryPage category={category} />;
}

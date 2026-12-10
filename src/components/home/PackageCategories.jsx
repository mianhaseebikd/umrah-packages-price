import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Gem,
  Heart,
  Star,
  Users,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { PACKAGE_CATEGORIES } from "@/lib/homeSections";

const ICONS = {
  stars: Star,
  gem: Gem,
  family: Users,
  heart: Heart,
};

function CategoryCard({ item }) {
  const Icon = ICONS[item.icon] || Star;

  return (
    <article className="card-shadow card-shadow-lift flex h-full flex-col rounded-2xl bg-white">
      <div className="relative">
        <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-light-blue">
          <Image
            src={item.image}
            alt={item.title}
            fill
            quality={45}
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute bottom-0 left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border-2 border-teal/25 bg-white shadow-[0_4px_14px_rgba(20,45,78,0.14)]">
          <Icon className="h-5 w-5 text-teal" strokeWidth={2.2} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pt-10 pb-5 text-center">
        <h3 className="text-[17px] font-bold tracking-tight text-navy">
          {item.title}
        </h3>
        <p className="mt-2 text-[13px] leading-5 text-muted">{item.tagline}</p>

        <ul className="mt-4 space-y-2.5 text-left">
          {item.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-[13px] leading-5 text-navy"
            >
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal/15">
                <Check className="h-2.5 w-2.5 text-teal" strokeWidth={3} />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <Link
            href={item.href}
            prefetch={false}
            className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-teal px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
          >
            View Packages
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function PackageCategories() {
  return (
    <section id="package-categories" className="bg-white py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-medium text-teal">Package categories</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Our Umrah Packages{" "}
            <span className="text-teal">Categories</span>
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            Select from our range of Umrah packages tailored to your needs and
            budget.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGE_CATEGORIES.map((item) => (
            <CategoryCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}

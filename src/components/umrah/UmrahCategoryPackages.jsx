import Container from "@/components/ui/Container";
import PackageCard from "@/components/home/PackageCard";

export default function UmrahCategoryPackages({ category }) {
  const packages = category.packages || [];

  return (
    <section id="packages" className="bg-white py-8 sm:py-10">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-1.5 text-sm font-medium text-teal">Package list</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {category.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            {category.description}
          </p>
        </div>

        {packages.length ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} packageData={pkg} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-center text-sm text-muted">
            Packages for this category will appear here soon. Browse all options
            on the{" "}
            <a href="/umrah" className="font-semibold text-teal hover:text-teal-hover">
              Umrah packages
            </a>{" "}
            page.
          </p>
        )}
      </Container>
    </section>
  );
}

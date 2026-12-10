import Container from "@/components/ui/Container";
import PackageCard from "@/components/home/PackageCard";
import { UMRAH_PACKAGES } from "@/lib/packages";

export default function ExplorePackages() {
  const packages = UMRAH_PACKAGES.slice(0, 6);

  return (
    <section id="packages" className="bg-[#F3F8FB] py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-medium text-teal">Umrah packages</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Explore Umrah Packages
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            Compare hotel distance, flights and room sharing — then open a package
            for full details and enquiry.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} packageData={pkg} />
          ))}
        </div>
      </Container>
    </section>
  );
}

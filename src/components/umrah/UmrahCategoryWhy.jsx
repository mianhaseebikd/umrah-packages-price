import { BadgeCheck, Hotel, ShieldCheck, Wallet } from "lucide-react";
import Container from "@/components/ui/Container";

const ICONS = [Wallet, Hotel, ShieldCheck, BadgeCheck];

export default function UmrahCategoryWhy({ category }) {
  const points = category.whyChoose || [];

  return (
    <section className="bg-white py-8 sm:py-10">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-1.5 text-sm font-medium text-teal">Why choose this</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Why Choose {category.title}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={point.title}
                className="rounded-2xl bg-[#f7f4ef] px-5 py-7 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center text-navy">
                  <Icon className="h-11 w-11" strokeWidth={1.6} />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-navy">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#444] sm:text-[15px]">
                  {point.text}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

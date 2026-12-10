import { Headphones, Plane, ShieldCheck, Star } from "lucide-react";
import Container from "@/components/ui/Container";

const POINTS = [
  {
    label: "Easy Booking",
    Icon: Plane,
  },
  {
    label: "Trusted & Secure",
    Icon: ShieldCheck,
  },
  {
    label: "24/7 Support",
    Icon: Headphones,
  },
  {
    label: "Best Prices",
    Icon: Star,
  },
];

export default function TrustPoints() {
  return (
    <section className="border-b border-border bg-white py-5 sm:py-6">
      <Container>
        <ul className="grid grid-cols-2 gap-4 sm:gap-0 lg:grid-cols-4">
          {POINTS.map(({ label, Icon }, index) => (
            <li
              key={label}
              className="relative flex items-center justify-center gap-2.5 sm:px-4"
            >
              {index > 0 ? (
                <span
                  aria-hidden
                  className="absolute top-1/2 left-0 hidden h-8 w-px -translate-y-1/2 bg-gold/70 sm:block"
                />
              ) : null}

              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-light-blue text-teal sm:h-14 sm:w-14">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2} />
              </span>
              <span className="text-[14px] font-semibold tracking-tight text-navy sm:text-[15px]">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

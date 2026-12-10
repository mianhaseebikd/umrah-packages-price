import { Building2, PlaneTakeoff, ShieldCheck, Wallet } from "lucide-react";
import Container from "@/components/ui/Container";

const POINTS = [
  {
    icon: Wallet,
    title: "Transparent pricing",
    text: "See per-person starting prices clearly before you decide.",
  },
  {
    icon: Building2,
    title: "Hotel distance clarity",
    text: "Know how far Makkah & Madinah hotels are from Haram and Masjid Nabawi.",
  },
  {
    icon: PlaneTakeoff,
    title: "City-wise departures",
    text: "Browse packages from Karachi, Lahore, Islamabad and more.",
  },
  {
    icon: ShieldCheck,
    title: "Duration options",
    text: "Choose 3 to 28 days based on leave, budget and worship preference.",
  },
];

export default function WhyCompare() {
  return (
    <section id="about" className="bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-teal">Why browse here</p>
            <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              Built for Pakistan travelers who want clarity
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              UmrahPackagePrice.pk helps you explore packages by month, duration and
              departure city — with clear hotel, flight and sharing details.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="rounded-2xl bg-light-blue/50 p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-light-blue text-teal">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="text-base font-semibold text-navy">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{point.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

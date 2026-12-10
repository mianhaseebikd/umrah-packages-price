import { CalendarDays, Clock3, MapPinned, ThumbsUp } from "lucide-react";
import Container from "@/components/ui/Container";

const STEPS = [
  {
    icon: CalendarDays,
    title: "Choose travel month",
    text: "Browse starting prices across all 12 months and open matching Umrah packages for your preferred travel window.",
  },
  {
    icon: Clock3,
    title: "Pick duration",
    text: "Select 3 to 28 days based on leave, budget and worship preference — short trips to longer stays.",
  },
  {
    icon: MapPinned,
    title: "Select departure city",
    text: "View packages from Karachi, Lahore, Islamabad, Multan and other major cities across Pakistan.",
  },
  {
    icon: ThumbsUp,
    title: "Review package details",
    text: "Check hotel distance, flights, sharing options and inclusions before you shortlist or enquire.",
  },
];

export default function HowItWorks({ id = "about" }) {
  return (
    <section id={id} className="bg-white py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-1.5 text-sm font-semibold tracking-wide text-teal">
            How it works
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-[1.85rem]">
            How to Choose the Right Umrah Package from Pakistan
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-muted sm:text-[15px]">
            Compare month, duration, city and inclusions in four clear steps —
            then shortlist packages that fit your budget and travel dates.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="mx-auto w-full max-w-xs rounded-2xl bg-[#f7f4ef] px-5 py-7 text-center sm:max-w-none"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center text-navy">
                  <Icon className="h-11 w-11" strokeWidth={1.6} />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-navy">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#444] sm:text-[15px] sm:leading-7">
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

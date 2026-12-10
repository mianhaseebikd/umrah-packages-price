import { CalendarDays, Clock3, Hotel, ThumbsUp } from "lucide-react";
import Container from "@/components/ui/Container";
import { formatPKR } from "@/lib/packages";

export default function PackageHowItWorks({ detail }) {
  const steps = [
    {
      icon: CalendarDays,
      title: "Confirm travel month",
      text: `Choose your preferred month for this ${detail.days}-day package from ${detail.departureCity} and match it with flight availability.`,
    },
    {
      icon: Clock3,
      title: "Check duration fit",
      text: `This package is planned for ${detail.duration}. Confirm nights in Makkah and Madinah suit your leave and worship plan.`,
    },
    {
      icon: Hotel,
      title: "Review hotels & distance",
      text: `Compare ${detail.makkahHotel} and ${detail.madinahHotel}, walking distance, shuttle support and ${detail.roomSharing?.toLowerCase() || "room sharing"}.`,
    },
    {
      icon: ThumbsUp,
      title: "Enquire with clear price",
      text: `Starting from ${formatPKR(detail.pricePerPerson)} per person. Confirm airfare, visa and final inclusions on WhatsApp before you book.`,
    },
  ];

  return (
    <section className="bg-white py-10 sm:py-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-1.5 text-sm font-medium text-teal">How it works</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            How to Book This {detail.packageType} Umrah Package
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-muted sm:text-base">
            Follow four clear steps for this {detail.days}-day journey from{" "}
            {detail.departureCity} — then enquire with your preferred travel
            dates.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-2xl bg-[#f7f4ef] px-5 py-7 text-center"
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

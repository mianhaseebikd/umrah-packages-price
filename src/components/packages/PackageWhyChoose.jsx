import { BadgeCheck, Hotel, ShieldCheck, Wallet } from "lucide-react";
import Container from "@/components/ui/Container";
import { formatPKR } from "@/lib/packages";

export default function PackageWhyChoose({ detail }) {
  const points = [
    {
      icon: Wallet,
      title: "Clear starting price",
      text: `This package starts from ${formatPKR(detail.pricePerPerson)} per person — so you can compare budget before requesting a date-specific quote.`,
    },
    {
      icon: Hotel,
      title: "Hotel distance clarity",
      text: `${detail.makkahHotel} (${detail.makkahDistance}) and ${detail.madinahHotel} (${detail.madinahDistance}) are listed upfront for easier planning.`,
    },
    {
      icon: ShieldCheck,
      title: "Practical inclusions",
      text: `Visa support, ${detail.hotelCategory.toLowerCase()} hotels, transport and flights scope are shown clearly for this ${detail.days}-day plan.`,
    },
    {
      icon: BadgeCheck,
      title: `Built for ${detail.departureCity} departures`,
      text: `Designed around ${detail.departureCity} travellers with ${detail.roomSharing?.toLowerCase() || "sharing"} and a ${detail.duration} stay window.`,
    },
  ];

  return (
    <section className="bg-white py-10 sm:py-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-1.5 text-sm font-medium text-teal">Why choose this</p>
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Why Choose This {detail.packageType} Umrah Package
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-muted sm:text-base">
            Clear price, hotel distance and inclusions for a {detail.days}-day
            Umrah journey from {detail.departureCity}.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => {
            const Icon = point.icon;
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
                <p className="mt-2.5 text-sm leading-6 text-[#444] sm:text-[15px] sm:leading-7">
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

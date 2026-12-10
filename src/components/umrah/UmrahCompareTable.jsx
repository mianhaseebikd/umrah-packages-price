import Link from "next/link";
import Container from "@/components/ui/Container";
import { COMPARE_ROWS } from "@/lib/umrahPage";

export default function UmrahCompareTable() {
  return (
    <section className="bg-light-blue py-8 sm:py-10">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-[1.85rem]">
            Compare Umrah Packages at a Glance
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-muted sm:text-[15px]">
            Use this catalogue to compare package type, trip length, starting
            price and airfare before opening a detailed package page.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3.5 font-semibold whitespace-nowrap sm:px-5">
                    Package
                  </th>
                  <th className="px-4 py-3.5 font-semibold whitespace-nowrap sm:px-5">
                    Best for
                  </th>
                  <th className="px-4 py-3.5 font-semibold whitespace-nowrap sm:px-5">
                    Typical duration
                  </th>
                  <th className="px-4 py-3.5 font-semibold whitespace-nowrap sm:px-5">
                    Land price from
                  </th>
                  <th className="px-4 py-3.5 font-semibold whitespace-nowrap sm:px-5">
                    Airfare
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, index) => (
                  <tr
                    key={row.name}
                    className={index % 2 === 0 ? "bg-white" : "bg-light-blue/40"}
                  >
                    <td className="border-t border-border px-4 py-3.5 sm:px-5">
                      <Link
                        href={row.href}
                        className="font-semibold text-teal underline underline-offset-2 hover:text-teal-hover"
                      >
                        {row.name}
                      </Link>
                    </td>
                    <td className="border-t border-border px-4 py-3.5 text-navy sm:px-5">
                      {row.bestFor}
                    </td>
                    <td className="border-t border-border px-4 py-3.5 text-navy whitespace-nowrap sm:px-5">
                      {row.duration}
                    </td>
                    <td className="border-t border-border px-4 py-3.5 font-semibold text-navy whitespace-nowrap sm:px-5">
                      {row.price}
                    </td>
                    <td className="border-t border-border px-4 py-3.5 text-muted sm:px-5">
                      {row.airfare}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-center text-[13px] leading-6 text-muted">
          Starting prices are per person and subject to hotel, room-sharing and
          travel-date availability. The written quotation controls the final
          inclusions and price.
        </p>
      </Container>
    </section>
  );
}

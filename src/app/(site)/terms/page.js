import Image from "next/image";
import Container from "@/components/ui/Container";
import PageContent from "@/components/ui/PageContent";
import GuideFaqs from "@/components/guides/GuideFaqs";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Terms and Conditions | UmrahPackagePrice.pk",
  description:
    "Terms and conditions for using UmrahPackagePrice.pk package and hotel comparison pages and enquiry forms.",
};

const TERMS_HTML = `
<p>Welcome to ${SITE.name}. By browsing this website or submitting an enquiry, you agree to the terms below. These terms help keep package and hotel comparisons clear for Pakistani pilgrims planning Umrah.</p>
<p>Package prices, hotel distances and inclusions shown on this site are guidance based on published listings and sample itineraries. Final cost, hotel names, flight details and availability are confirmed only on a written quotation for your travel dates.</p>
<h2>Information and quotations</h2>
<p>We aim to present transparent starting prices and hotel guidance. Operators may update rates, room types or hotel towers without notice. Always verify Makkah and Madinah hotel names, night splits, transport and airfare status before paying any deposit.</p>
<ul>
  <li>Listings are for comparison and planning, not a binding booking until confirmed in writing</li>
  <li>Seasonal demand can change hotel availability quickly</li>
  <li>Visa, Nusuk and entry rules follow Saudi authority updates</li>
</ul>
<h2>Enquiries and communication</h2>
<p>When you submit the enquiry form, you confirm that the contact details you share are accurate. We use your information to respond about Umrah packages and hotels. Do not share payment card details through unsecured channels.</p>
<blockquote><p>Clear written inclusions protect your journey. Compare calmly, confirm hotels in writing, then book with confidence.</p></blockquote>
`;

const TERMS_FAQS = [
  {
    q: "Are website prices final?",
    a: "No. Prices on listing pages are starting guidance. Your written quote confirms the final amount for your dates.",
  },
  {
    q: "Can hotels change after enquiry?",
    a: "Sometimes, especially in peak seasons. Always ask for the exact hotel name and distance on the voucher before payment.",
  },
  {
    q: "Who should I contact for booking help?",
    a: "Use the enquiry form or Contact page with your month, city and passenger count for a clearer response.",
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="relative w-full px-5 pt-1">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
            <Image
              src="/images/packages/madinah-2.jpg"
              alt="Terms and Conditions"
              fill
              priority
              quality={40}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-navy/78" />
          </div>
          <Container className="relative z-10 py-10 sm:py-12 lg:py-14">
            <div className="mx-auto max-w-3xl text-center text-white">
              <p className="mb-2 text-sm font-semibold tracking-wide text-teal">
                Legal
              </p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Terms and Conditions
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">
                How package listings, hotel guidance and enquiries work on{" "}
                {SITE.name}.
              </p>
            </div>
          </Container>
        </div>
      </section>

      <PageContent html={TERMS_HTML} className="bg-white" />
      <GuideFaqs faqs={TERMS_FAQS} />
    </>
  );
}

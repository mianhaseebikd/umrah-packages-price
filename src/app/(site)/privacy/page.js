import Image from "next/image";
import Container from "@/components/ui/Container";
import PageContent from "@/components/ui/PageContent";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy | UmrahPackagePrice.pk",
  description:
    "Privacy policy for UmrahPackagePrice.pk — how enquiry details are used when you request Umrah package quotes.",
};

const PRIVACY_HTML = `
<p>${SITE.name} respects your privacy. When you submit an enquiry, we collect details such as your name, mobile number, city, preferred duration, package type and passenger count so we can respond about Umrah packages and hotels.</p>
<h2>How we use your information</h2>
<p>Enquiry details are used to prepare quotations and follow-up messages about your Umrah plans. We do not sell your personal information. Access is limited to responding to your request and improving clear package comparisons.</p>
<h2>What you control</h2>
<p>Share only accurate contact details. Avoid sending passport scans or payment card numbers through the public enquiry form. For sensitive documents, wait for a secure channel confirmed by our team.</p>
<blockquote><p>Your enquiry helps us shortlist clearer options — we treat your contact details as planning information, not marketing spam.</p></blockquote>
`;

export default function PrivacyPage() {
  return (
    <>
      <section className="relative w-full px-5 pt-1">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
            <Image
              src="/images/packages/makkah-3.jpg"
              alt="Privacy Policy"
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
                Privacy Policy
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85 sm:text-base">
                How enquiry details are handled on {SITE.name}.
              </p>
            </div>
          </Container>
        </div>
      </section>

      <PageContent html={PRIVACY_HTML} className="bg-white" />
    </>
  );
}

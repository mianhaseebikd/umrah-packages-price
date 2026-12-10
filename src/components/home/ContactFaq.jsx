"use client";

import { useState } from "react";
import {
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plane,
  Send,
  User,
} from "lucide-react";
import Container from "@/components/ui/Container";
import FaqList from "@/components/ui/FaqList";
import { PACKAGE_TYPES, SITE } from "@/lib/constants";

const WHY_CHOOSE = [
  {
    q: "Transparent per-person pricing",
    a: "See clear starting prices before you decide — no hidden markup surprises on the listing page.",
  },
  {
    q: "Hotel distance clarity",
    a: "Know how far Makkah and Madinah hotels are from Haram and Masjid Nabawi so you can plan walking and transport.",
  },
  {
    q: "City-wise departures",
    a: "Browse packages from Karachi, Lahore, Islamabad, Multan, Peshawar, Faisalabad and more.",
  },
  {
    q: "Flexible duration options",
    a: "Choose 3 to 28 days based on leave, budget and worship preference — economy to 5-star styles.",
  },
  {
    q: "How much does an Umrah package cost from Pakistan?",
    a: "Land packages can start around PKR 89,000–112,000 per person. Complete economy packages with return airfare commonly start around PKR 230,000–270,000 depending on city and season.",
  },
  {
    q: "What is usually included?",
    a: "Published land packages typically include Umrah visa processing, Makkah and Madinah hotels, and Saudi ground transport. Airfare is either included or quoted separately for your dates.",
  },
];

const inputClass =
  "h-12 w-full rounded-xl border border-border bg-white pl-11 pr-3 text-sm text-navy outline-none transition-colors placeholder:text-muted/80 focus:border-teal focus:ring-2 focus:ring-teal/20";

export default function ContactFaq() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    packageType: "",
    message: "",
  });

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-gradient-to-b from-light-blue/40 via-white to-white py-12 sm:py-16">
      <Container>
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <p className="mb-1.5 text-sm font-semibold tracking-wide text-teal">
            Support & guidance
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-[1.85rem]">
            Why choose us & get in touch
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-muted sm:text-[15px]">
            Clear answers on pricing and packages — or send a message and we will
            help you shortlist.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Why Choose Us / FAQs */}
          <div className="rounded-2xl border border-border/80 bg-white p-5 shadow-[0_10px_32px_rgba(20,45,78,0.1)] sm:p-6">
            <p className="text-sm font-semibold tracking-wide text-teal">Why choose us</p>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-navy sm:text-2xl">
              FAQs travellers ask first
            </h3>
            <p className="mt-2 text-sm leading-7 text-muted">
              Quick answers on pricing, inclusions, cities and duration before
              you request a quote.
            </p>

            <div className="mt-5">
              <FaqList items={WHY_CHOOSE} title="" defaultOpen={0} />
            </div>
          </div>

          {/* Contact form */}
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-white shadow-[0_10px_32px_rgba(20,45,78,0.1)]">
            <div className="relative overflow-hidden bg-gradient-to-br from-navy via-[#1a3a5c] to-teal px-5 py-6 sm:px-6">
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-20"
                aria-hidden
              >
                <svg
                  viewBox="0 0 200 120"
                  className="h-full w-full"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.2"
                >
                  <path d="M40 100 V55 L70 30 L100 55 V100" />
                  <path d="M100 100 V48 L130 22 L160 48 V100" />
                  <circle cx="70" cy="48" r="6" />
                  <circle cx="130" cy="40" r="7" />
                  <path d="M20 100 H180" />
                </svg>
              </div>
              <div className="relative flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-teal">
                  <Headphones className="h-6 w-6 text-[#7dd3c7]" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-white">
                    Contact Us
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    Send us a message and we&apos;ll get back to you shortly.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <label className="relative block">
                  <span className="sr-only">Full Name</span>
                  <User
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-teal"
                    strokeWidth={2}
                  />
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="relative block">
                  <span className="sr-only">Email Address</span>
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-teal"
                    strokeWidth={2}
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="relative block">
                  <span className="sr-only">Phone Number</span>
                  <Phone
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-teal"
                    strokeWidth={2}
                  />
                  <input
                    required
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="relative block">
                  <span className="sr-only">Select Package</span>
                  <Plane
                    className="pointer-events-none absolute top-1/2 left-3.5 z-10 h-4 w-4 -translate-y-1/2 text-teal"
                    strokeWidth={2}
                  />
                  <select
                    required
                    name="packageType"
                    value={form.packageType}
                    onChange={(e) => updateField("packageType", e.target.value)}
                    className={`${inputClass} appearance-none pr-8`}
                  >
                    <option value="" disabled>
                      Select Package
                    </option>
                    {PACKAGE_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label} Package
                      </option>
                    ))}
                    <option value="Custom">Customized Package</option>
                    <option value="Land">Land Package</option>
                  </select>
                </label>
              </div>

              <label className="relative block">
                <span className="sr-only">Your Message</span>
                <MessageSquare
                  className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-teal"
                  strokeWidth={2}
                />
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Your Message..."
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="w-full resize-none rounded-xl border border-border bg-white py-3 pr-3 pl-11 text-sm text-navy outline-none transition-colors placeholder:text-muted/80 focus:border-teal focus:ring-2 focus:ring-teal/20"
                />
              </label>

              <button
                type="submit"
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
              >
                <Send className="h-4 w-4" strokeWidth={2.2} />
                Send Message
              </button>

              {submitted ? (
                <p className="text-center text-sm font-medium text-teal">
                  Thanks — your message is ready. We will respond shortly.
                </p>
              ) : null}
            </form>

            <div className="grid grid-cols-1 divide-y divide-border/80 border-t border-border bg-[#eef8f6] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="flex flex-col items-center px-3 py-4 text-center transition-colors hover:bg-white/50"
              >
                <Phone className="mb-1.5 h-4 w-4 text-teal" strokeWidth={2.2} />
                <span className="text-[13px] font-semibold text-navy">
                  {SITE.phone}
                </span>
                <span className="mt-0.5 text-[11px] text-muted">
                  Call Us Anytime
                </span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex flex-col items-center px-3 py-4 text-center transition-colors hover:bg-white/50"
              >
                <Mail className="mb-1.5 h-4 w-4 text-teal" strokeWidth={2.2} />
                <span className="text-[13px] font-semibold text-navy break-all">
                  {SITE.email}
                </span>
                <span className="mt-0.5 text-[11px] text-muted">Email Us</span>
              </a>
              <div className="flex flex-col items-center px-3 py-4 text-center">
                <MapPin className="mb-1.5 h-4 w-4 text-teal" strokeWidth={2.2} />
                <span className="text-[13px] font-semibold text-navy">
                  Lahore, Pakistan
                </span>
                <span className="mt-0.5 text-[11px] text-muted">
                  Visit Our Office
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

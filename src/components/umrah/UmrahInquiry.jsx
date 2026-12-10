"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import { PACKAGE_TYPES } from "@/lib/constants";

const fieldClass =
  "w-full border-0 border-b border-border bg-transparent px-0 py-2.5 text-sm text-navy outline-none transition-colors placeholder:text-muted/70 focus:border-teal";

const labelClass = "mb-1.5 block text-[12px] font-medium text-muted";

export default function UmrahInquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    duration: "",
    packageType: "",
    passengers: "",
  });

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="umrah-inquiry" className="bg-light-blue py-8 sm:py-10">
      <Container>
        <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-[1.75rem]">
          Need a Umrah Package at Best Price?
        </h2>

        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className={labelClass}>Your Name *</span>
              <input
                required
                type="text"
                name="name"
                placeholder="Enter Full Name"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Mobile Number *</span>
              <div className="flex items-center gap-2 border-b border-border focus-within:border-teal">
                <span className="shrink-0 pb-2.5 text-sm text-navy">+92</span>
                <input
                  required
                  type="tel"
                  name="phone"
                  placeholder="Enter Mobile Number"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="w-full border-0 bg-transparent px-0 py-2.5 text-sm text-navy outline-none placeholder:text-muted/70"
                />
              </div>
            </label>

            <label className="block">
              <span className={labelClass}>Your City/Location *</span>
              <input
                required
                type="text"
                name="city"
                placeholder="Enter Your City or Location"
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Duration of Umrah *</span>
              <input
                required
                type="text"
                name="duration"
                placeholder="Enter Umrah Duration"
                value={form.duration}
                onChange={(e) => updateField("duration", e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Package Type *</span>
              <select
                required
                name="packageType"
                value={form.packageType}
                onChange={(e) => updateField("packageType", e.target.value)}
                className={`${fieldClass} appearance-none pr-6`}
              >
                <option value="" disabled>
                  Select Package Type
                </option>
                {PACKAGE_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
                <option value="5-Star">5 Star</option>
                <option value="Ramadan">Ramadan</option>
                <option value="December">December</option>
              </select>
            </label>

            <label className="block">
              <span className={labelClass}>Number of Passengers *</span>
              <input
                required
                type="number"
                min="1"
                name="passengers"
                placeholder="Enter Number of Passengers"
                value={form.passengers}
                onChange={(e) => updateField("passengers", e.target.value)}
                className={fieldClass}
              />
            </label>
          </div>

          <div>
            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center justify-center rounded-md bg-teal px-8 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
            >
              Submit
            </button>

            {submitted ? (
              <p className="mt-3 text-sm font-medium text-teal">
                Thanks — your inquiry is ready. We will respond shortly.
              </p>
            ) : null}
          </div>
        </form>
      </Container>
    </section>
  );
}

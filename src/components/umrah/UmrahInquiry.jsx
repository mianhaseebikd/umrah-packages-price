"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import { INQUIRY_DURATIONS, PACKAGE_TYPES } from "@/lib/constants";

const fieldClass =
  "w-full border-0 border-b border-border bg-transparent px-0 py-2.5 text-sm text-navy outline-none transition-colors placeholder:text-muted/70 focus:border-teal";

const labelClass = "mb-1.5 block text-[12px] font-medium text-muted";

function UnderlineSelect({
  label,
  name,
  value,
  onChange,
  placeholder,
  options,
  required = false,
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <span className="relative block">
        <select
          required={required}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldClass} appearance-none pr-6 ${
            value ? "text-navy" : "text-muted/70"
          }`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-navy">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-0 h-4 w-4 -translate-y-1/2 text-muted"
          strokeWidth={2}
          aria-hidden
        />
      </span>
    </label>
  );
}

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

            <UnderlineSelect
              label="Duration of Umrah *"
              name="duration"
              required
              placeholder="Select Duration"
              options={INQUIRY_DURATIONS}
              value={form.duration}
              onChange={(value) => updateField("duration", value)}
            />

            <UnderlineSelect
              label="Package Type *"
              name="packageType"
              required
              placeholder="Select Package Type"
              options={PACKAGE_TYPES}
              value={form.packageType}
              onChange={(value) => updateField("packageType", value)}
            />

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

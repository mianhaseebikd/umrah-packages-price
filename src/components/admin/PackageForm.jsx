"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { parseFaqText, serializeFaqs } from "@/lib/faqText";

const CkEditorField = dynamic(
  () => import("@/components/admin/CkEditorField"),
  { ssr: false },
);

const emptyForm = {
  slug: "",
  legacyId: "",
  title: "",
  image: "/images/packages/makkah-1.jpg",
  pricePerPerson: 250000,
  originalPrice: 300000,
  duration: "",
  days: 7,
  hotelCategory: "",
  roomSharing: "",
  departureCity: "",
  packageType: "",
  travelMonth: "all",
  travelMonthLabel: "All Year",
  makkahHotel: "",
  makkahDistance: "",
  madinahHotel: "",
  madinahDistance: "",
  flight: "",
  includes: "Visa, Return flights, Hotels, Transport",
  contentHtml: "",
  tagline: "",
  badge: "",
  isPopular: false,
  isActive: true,
  sortOrder: 0,
};

const inputClass =
  "h-8 w-full rounded-md border border-[#dce3ee] px-2.5 text-sm outline-none focus:border-teal";

function groupDefs(items) {
  const map = {
    star: [],
    duration: [],
    month: [],
    city: [],
    packageType: [],
    roomSharing: [],
  };
  for (const item of items || []) {
    if (map[item.type] && item.isActive !== false) map[item.type].push(item);
  }
  return map;
}

export default function PackageForm({
  mode = "create",
  initialItem = null,
  onSaved,
}) {
  const router = useRouter();
  const [defs, setDefs] = useState(groupDefs([]));
  const [form, setForm] = useState(emptyForm);
  const [faqText, setFaqText] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/definitions")
      .then((r) => r.json())
      .then((data) => setDefs(groupDefs(data.items || [])));
  }, []);

  useEffect(() => {
    if (!initialItem) {
      setForm(emptyForm);
      setFaqText("");
      return;
    }
    setForm({
      ...emptyForm,
      ...initialItem,
      includes: Array.isArray(initialItem.includes)
        ? initialItem.includes.join(", ")
        : initialItem.includes || "",
      contentHtml: initialItem.contentHtml || "",
    });
    setFaqText(serializeFaqs(initialItem.faqs || []));
  }, [initialItem]);

  const monthOptions = useMemo(() => defs.month || [], [defs]);
  const durationOptions = useMemo(() => defs.duration || [], [defs]);
  const starOptions = useMemo(() => defs.star || [], [defs]);
  const cityOptions = useMemo(() => defs.city || [], [defs]);
  const typeOptions = useMemo(() => defs.packageType || [], [defs]);
  const shareOptions = useMemo(() => defs.roomSharing || [], [defs]);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function onDurationChange(value) {
    const found = durationOptions.find((d) => d.value === value);
    setForm((prev) => ({
      ...prev,
      duration: value,
      days: found?.meta?.days || prev.days,
    }));
  }

  function onMonthChange(value) {
    const found = monthOptions.find((m) => m.value === value);
    setForm((prev) => ({
      ...prev,
      travelMonth: value,
      travelMonthLabel:
        found?.meta?.label || found?.label || (value === "all" ? "All Year" : value),
    }));
  }

  async function onSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const payload = {
      ...form,
      pricePerPerson: Number(form.pricePerPerson),
      originalPrice: Number(form.originalPrice || 0),
      sortOrder: Number(form.sortOrder || 0),
      days: Number(form.days || 7),
      nights: Math.max(Number(form.days || 7) - 1, 0),
      includes: String(form.includes)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      faqs: parseFaqText(faqText),
      seo: {
        metaTitle: `${form.title} | UmrahPackagePrice.pk`,
        metaDescription: `${form.title} from ${form.departureCity}`,
        metaKeywords: `${form.packageType}, ${form.departureCity}, ${form.duration}`,
      },
    };

    if (!payload.slug && payload.title) {
      payload.slug = String(payload.title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }

    const editingId = initialItem?._id;
    const res = await fetch(
      editingId ? `/api/admin/packages/${editingId}` : "/api/admin/packages",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    const data = await res.json();
    setSaving(false);
    if (!res.ok) {
      setMessage(data.error || "Save failed");
      return;
    }
    setMessage(editingId ? "Package updated" : "Package created");
    onSaved?.(data.item);
    if (mode === "create") {
      router.push("/admin/packages");
      router.refresh();
    }
  }

  function Select({ label, value, onChange, options, required }) {
    return (
      <label className="block text-sm">
        <span className="mb-1 block font-semibold text-[#3e4676]">{label}</span>
        <select
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
          required={required}
        >
          <option value="">Select...</option>
          {options.map((opt) => (
            <option key={opt._id || opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    );
  }

  return (
    <form
      onSubmit={onSave}
      className="space-y-4 rounded-lg border border-[#e7ebf3] bg-white p-4"
    >
      <h2 className="text-sm font-semibold text-[#222e3c]">
        {mode === "edit" ? "Edit package" : "Add new package"}
      </h2>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        <label className="block text-sm md:col-span-2 xl:col-span-2">
          <span className="mb-1 block font-semibold text-[#3e4676]">Title</span>
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => setField("title", e.target.value)}
            required
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-semibold text-[#3e4676]">Slug</span>
          <input
            className={inputClass}
            value={form.slug}
            onChange={(e) => setField("slug", e.target.value)}
            placeholder="auto from title"
          />
        </label>

        <Select
          label="Duration"
          value={form.duration}
          onChange={onDurationChange}
          options={durationOptions}
          required
        />
        <Select
          label="Star / category (Star Wise)"
          value={form.hotelCategory || form.packageType}
          onChange={(v) => {
            const found = starOptions.find((o) => o.value === v || o.label === v);
            const slug = found?.slug || "";
            if (/star|luxury/i.test(slug) || /\d\s*star|luxury/i.test(v)) {
              setField("hotelCategory", found?.value || v);
              if (/luxury/i.test(slug || v)) setField("packageType", "Luxury");
            } else {
              setField("packageType", found?.value || v);
              setField("hotelCategory", form.hotelCategory || "3 Star");
            }
          }}
          options={starOptions.map((o) => ({
            ...o,
            label: o.label,
            value: o.value,
          }))}
          required
        />
        <Select
          label="Package type"
          value={form.packageType}
          onChange={(v) => setField("packageType", v)}
          options={
            typeOptions.length
              ? typeOptions
              : starOptions.filter(
                  (o) => !/star|luxury/i.test(o.slug || ""),
                )
          }
          required
        />
        <Select
          label="Departure city"
          value={form.departureCity}
          onChange={(v) => setField("departureCity", v)}
          options={cityOptions}
          required
        />
        <Select
          label="Travel month"
          value={form.travelMonth}
          onChange={onMonthChange}
          options={monthOptions}
          required
        />
        <Select
          label="Room sharing"
          value={form.roomSharing}
          onChange={(v) => setField("roomSharing", v)}
          options={shareOptions}
          required
        />

        {[
          ["makkahHotel", "Makkah hotel"],
          ["makkahDistance", "Makkah distance"],
          ["madinahHotel", "Madinah hotel"],
          ["madinahDistance", "Madinah distance"],
          ["flight", "Flight"],
          ["image", "Image path"],
          ["badge", "Badge"],
          ["tagline", "Tagline"],
          ["legacyId", "Legacy ID"],
          ["sortOrder", "Sort order"],
        ].map(([key, label]) => (
          <label key={key} className="block text-sm">
            <span className="mb-1 block font-semibold text-[#3e4676]">
              {label}
            </span>
            <input
              className={inputClass}
              value={form[key] ?? ""}
              onChange={(e) => setField(key, e.target.value)}
            />
          </label>
        ))}

        <label className="block text-sm">
          <span className="mb-1 block font-semibold text-[#3e4676]">
            Price / person
          </span>
          <input
            type="number"
            className={inputClass}
            value={form.pricePerPerson}
            onChange={(e) => setField("pricePerPerson", e.target.value)}
            required
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-semibold text-[#3e4676]">
            Original price
          </span>
          <input
            type="number"
            className={inputClass}
            value={form.originalPrice}
            onChange={(e) => setField("originalPrice", e.target.value)}
          />
        </label>
        <label className="block text-sm md:col-span-2 xl:col-span-3">
          <span className="mb-1 block font-semibold text-[#3e4676]">
            Includes (comma separated)
          </span>
          <input
            className={inputClass}
            value={form.includes}
            onChange={(e) => setField("includes", e.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-4 text-sm">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={Boolean(form.isPopular)}
            onChange={(e) => setField("isPopular", e.target.checked)}
          />
          Popular
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={Boolean(form.isActive)}
            onChange={(e) => setField("isActive", e.target.checked)}
          />
          Active
        </label>
      </div>

      <CkEditorField
        label="Package detail content"
        value={form.contentHtml || ""}
        onChange={(html) => setField("contentHtml", html)}
      />

      <div>
        <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
          FAQs (paste Q/A)
        </span>
        <textarea
          value={faqText}
          onChange={(e) => setFaqText(e.target.value)}
          rows={6}
          className="w-full rounded-md border border-[#dce3ee] px-2.5 py-2 text-sm outline-none focus:border-teal"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-teal px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          {saving
            ? "Saving..."
            : mode === "edit"
              ? "Update package"
              : "Create package"}
        </button>
      </div>
      {message ? <p className="text-sm text-teal">{message}</p> : null}
    </form>
  );
}

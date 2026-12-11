"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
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
  duration: "7 Days / 6 Nights",
  days: 7,
  hotelCategory: "3 Star",
  roomSharing: "Quad Sharing",
  departureCity: "Lahore",
  packageType: "Economy",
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
  "h-9 w-full rounded-md border border-[#dce3ee] px-2.5 text-[13px] outline-none focus:border-[#3b7ddd]";

export default function AdminPackagesPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [faqText, setFaqText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/packages");
    const data = await res.json();
    setItems(data.items || []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function startEdit(item) {
    setEditingId(item._id);
    setForm({
      ...emptyForm,
      ...item,
      includes: Array.isArray(item.includes) ? item.includes.join(", ") : "",
      contentHtml: item.contentHtml || "",
      tagline: item.tagline || "",
      badge: item.badge || "",
      legacyId: item.legacyId || "",
    });
    setFaqText(serializeFaqs(item.faqs || []));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setFaqText("");
  }

  async function onSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const daysMatch = String(form.duration || "").match(/(\d+)\s*Days?/i);
    const payload = {
      ...form,
      pricePerPerson: Number(form.pricePerPerson),
      originalPrice: Number(form.originalPrice || 0),
      sortOrder: Number(form.sortOrder || 0),
      days: Number(form.days || daysMatch?.[1] || 7),
      nights: Math.max(Number(form.days || daysMatch?.[1] || 7) - 1, 0),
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
    resetForm();
    await load();
  }

  async function onDelete(id) {
    if (!confirm("Delete this package?")) return;
    await fetch(`/api/admin/packages/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold text-[#222e3c]">Packages</h1>
        <p className="mt-0.5 text-[12px] text-[#6c757d]">
          Full package CRUD — criteria, detail content and FAQs. Detail pages
          generate from this data.
        </p>
      </div>

      <form
        onSubmit={onSave}
        className="space-y-4 rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)]"
      >
        <h2 className="text-[14px] font-semibold text-[#222e3c]">
          {editingId ? "Edit package" : "Add package"}
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {[
            ["title", "Title"],
            ["slug", "Slug"],
            ["legacyId", "Legacy ID"],
            ["duration", "Duration"],
            ["days", "Days"],
            ["image", "Image path"],
            ["hotelCategory", "Hotel category"],
            ["roomSharing", "Room sharing"],
            ["departureCity", "Departure city"],
            ["packageType", "Package type"],
            ["travelMonth", "Travel month (01-12 or all)"],
            ["travelMonthLabel", "Month label"],
            ["makkahHotel", "Makkah hotel"],
            ["makkahDistance", "Makkah distance"],
            ["madinahHotel", "Madinah hotel"],
            ["madinahDistance", "Madinah distance"],
            ["flight", "Flight"],
            ["badge", "Badge"],
            ["tagline", "Tagline"],
            ["sortOrder", "Sort order"],
          ].map(([key, label]) => (
            <label key={key} className="block text-[12px]">
              <span className="mb-1 block font-semibold text-[#3e4676]">
                {label}
              </span>
              <input
                value={form[key] ?? ""}
                onChange={(e) => setField(key, e.target.value)}
                className={inputClass}
                required={["title", "slug", "duration"].includes(key)}
              />
            </label>
          ))}
          <label className="block text-[12px]">
            <span className="mb-1 block font-semibold text-[#3e4676]">
              Price / person
            </span>
            <input
              type="number"
              value={form.pricePerPerson}
              onChange={(e) => setField("pricePerPerson", e.target.value)}
              className={inputClass}
              required
            />
          </label>
          <label className="block text-[12px]">
            <span className="mb-1 block font-semibold text-[#3e4676]">
              Original price
            </span>
            <input
              type="number"
              value={form.originalPrice}
              onChange={(e) => setField("originalPrice", e.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block text-[12px] md:col-span-2 xl:col-span-3">
            <span className="mb-1 block font-semibold text-[#3e4676]">
              Includes (comma separated)
            </span>
            <input
              value={form.includes}
              onChange={(e) => setField("includes", e.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-4 text-[12px]">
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
          label="Package detail content (Description)"
          value={form.contentHtml || ""}
          onChange={(html) => setField("contentHtml", html)}
        />

        <div>
          <span className="mb-1 block text-[12px] font-semibold text-[#3e4676]">
            FAQs (paste Q/A)
          </span>
          <textarea
            value={faqText}
            onChange={(e) => setFaqText(e.target.value)}
            rows={7}
            className="w-full rounded-md border border-[#dce3ee] px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
            placeholder={"Question?\nAnswer\n\nNext question?\nNext answer"}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-[#3b7ddd] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-60"
          >
            {saving
              ? "Saving..."
              : editingId
                ? "Update package"
                : "Create package"}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-md border border-[#dce3ee] px-4 py-2 text-[13px] font-semibold"
            >
              Cancel
            </button>
          ) : null}
        </div>
        {message ? <p className="text-[12px] text-teal">{message}</p> : null}
      </form>

      <div className="overflow-hidden rounded-lg border border-[#e7ebf3] bg-white shadow-[0_1px_2px_rgba(34,46,60,0.04)]">
        <div className="border-b border-[#e7ebf3] px-4 py-3">
          <h2 className="text-[14px] font-semibold text-[#222e3c]">
            All packages ({items.length})
          </h2>
        </div>
        {loading ? (
          <p className="p-4 text-[12px] text-[#6c757d]">Loading...</p>
        ) : (
          <div className="divide-y divide-[#e7ebf3]">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#222e3c]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#6c757d]">
                    {item.duration} · {item.departureCity} · Rs{" "}
                    {Number(item.pricePerPerson).toLocaleString("en-PK")}
                    {!item.isActive ? " · Inactive" : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="rounded-md bg-[#e8f1fb] px-3 py-1.5 text-[12px] font-medium text-[#3b7ddd]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item._id)}
                    className="rounded-md bg-red-50 px-3 py-1.5 text-[12px] font-medium text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

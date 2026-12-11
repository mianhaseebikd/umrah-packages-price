"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { parseFaqText, serializeFaqs } from "@/lib/faqText";

const CkEditorField = dynamic(
  () => import("@/components/admin/CkEditorField"),
  { ssr: false },
);

const TYPES = [
  { value: "package-category", label: "Package categories" },
  { value: "duration", label: "Day-wise" },
  { value: "month", label: "Months" },
  { value: "city", label: "Cities" },
  { value: "hotel-category", label: "Hotel categories" },
  { value: "star", label: "Star pages" },
];

const inputClass =
  "h-9 w-full rounded-md border border-[#dce3ee] px-2.5 text-[13px] outline-none focus:border-[#3b7ddd]";
const labelClass = "mb-1 block text-[12px] font-semibold text-[#3e4676]";
const cardClass =
  "rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)]";

export default function AdminLandingsPage() {
  const [type, setType] = useState("package-category");
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [form, setForm] = useState(null);
  const [faqText, setFaqText] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function load(nextType = type) {
    const res = await fetch(`/api/admin/landings?type=${nextType}`);
    const data = await res.json();
    const list = data.items || [];
    setItems(list);
    const first = list[0] || null;
    setSelectedId(first?._id || "");
    setForm(first);
    setFaqText(serializeFaqs(first?.faqs || []));
    setMessage("");
  }

  useEffect(() => {
    load(type);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const options = useMemo(
    () => items.map((item) => ({ id: item._id, title: item.title || item.slug })),
    [items],
  );

  function selectItem(id) {
    const found = items.find((item) => item._id === id);
    setSelectedId(id);
    setForm(found || null);
    setFaqText(serializeFaqs(found?.faqs || []));
    setMessage("");
  }

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function setSeo(key, value) {
    setForm((prev) => ({
      ...prev,
      seo: { ...(prev.seo || {}), [key]: value },
    }));
  }

  async function onSave(e) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setMessage("");
    const payload = {
      ...form,
      faqs: parseFaqText(faqText),
      contentHtml: form.contentHtml || form.description1 || "",
      description1: form.description1 || form.contentHtml || "",
    };
    const res = await fetch(`/api/admin/landings/${form._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (!res.ok) {
      setMessage("Save failed");
      return;
    }
    const data = await res.json();
    setMessage("Landing saved");
    setItems((prev) =>
      prev.map((item) => (item._id === data.item._id ? data.item : item)),
    );
    setForm(data.item);
    setFaqText(serializeFaqs(data.item.faqs || []));
  }

  async function onDelete() {
    if (!form?._id || !confirm("Delete this landing page?")) return;
    await fetch(`/api/admin/landings/${form._id}`, { method: "DELETE" });
    await load(type);
  }

  if (!form) {
    return (
      <div className="space-y-4">
        <h1 className="text-lg font-semibold text-[#222e3c]">
          Categories & landings
        </h1>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setType(t.value)}
              className={`rounded-md px-3 py-1.5 text-[12px] font-semibold ${
                type === t.value
                  ? "bg-[#3b7ddd] text-white"
                  : "border border-[#dce3ee] bg-white text-[#3e4676]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="text-[12px] text-[#6c757d]">
          No landings yet. Run Seed from Dashboard first.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-[#222e3c]">
            Categories & landings
          </h1>
          <p className="mt-0.5 text-[12px] text-[#6c757d]">
            CMS for package categories, day-wise, months, cities and hotel
            categories. Content here drives SEO pages.
          </p>
        </div>
        <label className="min-w-[220px]">
          <span className={labelClass}>Select landing</span>
          <select
            value={selectedId}
            onChange={(e) => selectItem(e.target.value)}
            className={inputClass}
          >
            {options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setType(t.value)}
            className={`rounded-md px-3 py-1.5 text-[12px] font-semibold ${
              type === t.value
                ? "bg-[#3b7ddd] text-white"
                : "border border-[#dce3ee] bg-white text-[#3e4676]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={onSave} className="space-y-4">
        <div className={cardClass}>
          <h2 className="mb-3 text-[14px] font-semibold">Page information</h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            <label>
              <span className={labelClass}>Title</span>
              <input
                value={form.title || ""}
                onChange={(e) => setField("title", e.target.value)}
                className={inputClass}
              />
            </label>
            <label>
              <span className={labelClass}>H1 / Hero title</span>
              <input
                value={form.heroTitle || ""}
                onChange={(e) => setField("heroTitle", e.target.value)}
                className={inputClass}
              />
            </label>
            <label>
              <span className={labelClass}>SEO slug / URL</span>
              <input
                value={form.seoSlug || ""}
                onChange={(e) => setField("seoSlug", e.target.value)}
                className={inputClass}
              />
            </label>
            <label>
              <span className={labelClass}>Meta title</span>
              <input
                value={form.seo?.metaTitle || ""}
                onChange={(e) => setSeo("metaTitle", e.target.value)}
                className={inputClass}
              />
            </label>
            <label>
              <span className={labelClass}>Meta keywords</span>
              <input
                value={form.seo?.metaKeywords || ""}
                onChange={(e) => setSeo("metaKeywords", e.target.value)}
                className={inputClass}
              />
            </label>
            <label>
              <span className={labelClass}>Meta description</span>
              <textarea
                value={form.seo?.metaDescription || ""}
                onChange={(e) => setSeo("metaDescription", e.target.value)}
                rows={2}
                className="w-full rounded-md border border-[#dce3ee] px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
              />
            </label>
            <label className="md:col-span-2 xl:col-span-3">
              <span className={labelClass}>Short description</span>
              <textarea
                value={form.shortDescription || form.description || ""}
                onChange={(e) => setField("shortDescription", e.target.value)}
                rows={2}
                className="w-full rounded-md border border-[#dce3ee] px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
              />
            </label>
          </div>
        </div>

        <div className={cardClass}>
          <CkEditorField
            label="Description 1 / main content"
            value={form.description1 || form.contentHtml || ""}
            onChange={(html) => {
              setField("description1", html);
              setField("contentHtml", html);
            }}
          />
        </div>

        <div className={cardClass}>
          <CkEditorField
            label="Description 2 — below CTA"
            value={form.description2 || ""}
            onChange={(html) => setField("description2", html)}
          />
        </div>

        <div className={cardClass}>
          <h2 className="mb-1 text-[14px] font-semibold">FAQs</h2>
          <p className="mb-2 text-[12px] text-[#6c757d]">
            Question on one line, answer on next. Blank line between FAQs.
          </p>
          <textarea
            value={faqText}
            onChange={(e) => setFaqText(e.target.value)}
            rows={8}
            className="w-full rounded-md border border-[#dce3ee] px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
          />
        </div>

        <div className={cardClass}>
          <CkEditorField
            label="Description 3 — below inquiry"
            value={form.description3 || ""}
            onChange={(html) => setField("description3", html)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-[#3b7ddd] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save landing"}
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="rounded-md border border-red-200 bg-red-50 px-4 py-2 text-[13px] font-semibold text-red-700"
          >
            Delete
          </button>
          {message ? (
            <p className="self-center text-[12px] text-teal">{message}</p>
          ) : null}
        </div>
      </form>
    </div>
  );
}

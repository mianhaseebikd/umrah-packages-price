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
  name: "",
  city: "Makkah",
  stars: "3",
  category: "3-star",
  categoryLabel: "3 Star",
  distance: "",
  image: "/images/packages/makkah-1.jpg",
  gallery: "",
  tagline: "",
  shortFocus: "",
  heroTitle: "",
  description: "",
  contentHtml: "",
  isActive: true,
  sortOrder: 0,
};

const inputClass =
  "h-9 w-full rounded-md border border-[#dce3ee] px-2.5 text-[13px] outline-none focus:border-[#3b7ddd]";
const labelClass = "mb-1 block text-[12px] font-semibold text-[#3e4676]";
const cardClass =
  "rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)]";

export default function AdminHotelsPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [faqText, setFaqText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/hotels");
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

  function resetForm() {
    setForm(emptyForm);
    setFaqText("");
    setEditingId(null);
  }

  function startEdit(item) {
    setEditingId(item._id);
    setForm({
      slug: item.slug || "",
      name: item.name || "",
      city: item.city || "Makkah",
      stars: item.stars || "3",
      category: item.category || "3-star",
      categoryLabel: item.categoryLabel || "",
      distance: item.distance || "",
      image: item.image || "",
      gallery: (item.gallery || []).join("\n"),
      tagline: item.tagline || "",
      shortFocus: item.shortFocus || "",
      heroTitle: item.heroTitle || "",
      description: item.description || "",
      contentHtml: item.contentHtml || "",
      isActive: item.isActive !== false,
      sortOrder: item.sortOrder || 0,
    });
    setFaqText(serializeFaqs(item.faqs || []));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function onSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const payload = {
      ...form,
      gallery: String(form.gallery || "")
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      faqs: parseFaqText(faqText),
      title: `${form.name} Umrah Hotel`,
      eyebrow: `${form.city} hotel`,
      heroTitle: form.heroTitle || `${form.name} for Umrah`,
      sortOrder: Number(form.sortOrder) || 0,
    };
    const res = await fetch(
      editingId ? `/api/admin/hotels/${editingId}` : "/api/admin/hotels",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    setSaving(false);
    if (!res.ok) {
      setMessage("Save failed");
      return;
    }
    setMessage(editingId ? "Hotel updated" : "Hotel created");
    resetForm();
    await load();
  }

  async function onDelete(id) {
    if (!confirm("Delete this hotel?")) return;
    await fetch(`/api/admin/hotels/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-semibold text-[#222e3c]">Hotels</h1>
        <p className="mt-0.5 text-[12px] text-[#6c757d]">
          Manage hotel listings, gallery images and detail content.
        </p>
      </div>

      <form onSubmit={onSave} className={`${cardClass} space-y-4`}>
        <h2 className="text-[14px] font-semibold text-[#222e3c]">
          {editingId ? "Edit hotel" : "Add hotel"}
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {[
            ["name", "Hotel name"],
            ["slug", "Slug"],
            ["city", "City"],
            ["stars", "Stars"],
            ["category", "Category slug"],
            ["categoryLabel", "Category label"],
            ["distance", "Distance"],
            ["image", "Main image"],
            ["heroTitle", "H1 / Hero title"],
            ["tagline", "Tagline"],
            ["shortFocus", "Short focus"],
            ["sortOrder", "Sort order"],
          ].map(([key, label]) => (
            <label key={key} className="block">
              <span className={labelClass}>{label}</span>
              <input
                value={form[key] ?? ""}
                onChange={(e) => setField(key, e.target.value)}
                className={inputClass}
                required={["name", "slug"].includes(key)}
              />
            </label>
          ))}
          <label className="block md:col-span-2 xl:col-span-3">
            <span className={labelClass}>Short description</span>
            <textarea
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              rows={2}
              className="w-full rounded-md border border-[#dce3ee] px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
            />
          </label>
          <label className="block md:col-span-2 xl:col-span-3">
            <span className={labelClass}>Gallery images (one URL per line)</span>
            <textarea
              value={form.gallery}
              onChange={(e) => setField("gallery", e.target.value)}
              rows={4}
              className="w-full rounded-md border border-[#dce3ee] px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
            />
          </label>
        </div>

        <CkEditorField
          label="Hotel detail content"
          value={form.contentHtml}
          onChange={(html) => setField("contentHtml", html)}
        />

        <div>
          <span className={labelClass}>FAQs (paste Q/A)</span>
          <textarea
            value={faqText}
            onChange={(e) => setFaqText(e.target.value)}
            rows={6}
            className="w-full rounded-md border border-[#dce3ee] px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
            placeholder={"Question?\nAnswer here.\n\nNext question?\nNext answer."}
          />
        </div>

        <label className="inline-flex items-center gap-2 text-[12px]">
          <input
            type="checkbox"
            checked={Boolean(form.isActive)}
            onChange={(e) => setField("isActive", e.target.checked)}
          />
          Active
        </label>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-[#3b7ddd] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Update hotel" : "Create hotel"}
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

      <div className={cardClass}>
        <h2 className="mb-3 text-[14px] font-semibold">
          All hotels ({items.length})
        </h2>
        {loading ? (
          <p className="text-[12px] text-[#6c757d]">Loading...</p>
        ) : (
          <div className="divide-y divide-[#e7ebf3]">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#222e3c]">
                    {item.name}
                  </p>
                  <p className="text-[12px] text-[#6c757d]">
                    {item.city} · {item.categoryLabel} · {item.distance}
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

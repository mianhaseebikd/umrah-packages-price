"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { parseFaqText, serializeFaqs } from "@/lib/faqText";
import { CMS_PAGE_DEFS, emptyCmsPage } from "@/lib/cmsPageDefaults";

const CkEditorField = dynamic(
  () => import("@/components/admin/CkEditorField"),
  { ssr: false },
);

const inputClass =
  "h-9 w-full rounded-md border border-[#dce3ee] bg-white px-2.5 text-[13px] text-[#3e4676] outline-none focus:border-[#3b7ddd]";
const labelClass = "mb-1 block text-[12px] font-semibold text-[#3e4676]";
const cardClass =
  "rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)]";

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

export default function AdminPagesPage() {
  const [items, setItems] = useState([]);
  const [slug, setSlug] = useState("home");
  const [page, setPage] = useState(null);
  const [faqText, setFaqText] = useState("");
  const [faqPreview, setFaqPreview] = useState([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/pages")
      .then((r) => r.json())
      .then((data) => {
        const fromDb = data.items || [];
        const merged = CMS_PAGE_DEFS.map((def) => {
          const found = fromDb.find((p) => p.slug === def.slug);
          return found
            ? {
                ...emptyCmsPage(def.slug),
                ...found,
                seo: { ...def.seo, ...(found.seo || {}) },
              }
            : emptyCmsPage(def.slug);
        });
        for (const item of fromDb) {
          if (!merged.some((p) => p.slug === item.slug)) merged.push(item);
        }
        setItems(merged);
        const first = merged.find((p) => p.slug === "home") || merged[0];
        setSlug(first.slug);
        setPage(first);
        setFaqText(serializeFaqs(first.faqs || []));
      });
  }, []);

  const pageOptions = useMemo(
    () =>
      (items.length ? items : CMS_PAGE_DEFS).map((p) => ({
        slug: p.slug,
        title: p.title,
      })),
    [items],
  );

  function selectPage(nextSlug) {
    const found =
      items.find((p) => p.slug === nextSlug) || emptyCmsPage(nextSlug);
    setSlug(nextSlug);
    setPage(found);
    setFaqText(serializeFaqs(found.faqs || []));
    setFaqPreview([]);
    setMessage("");
  }

  function setField(key, value) {
    setPage((prev) => ({ ...prev, [key]: value }));
  }

  function setSeo(key, value) {
    setPage((prev) => ({
      ...prev,
      seo: { ...(prev.seo || {}), [key]: value },
    }));
  }

  function previewFaqs() {
    setFaqPreview(parseFaqText(faqText));
  }

  async function onSave(e) {
    e.preventDefault();
    if (!page) return;
    setSaving(true);
    setMessage("");
    const faqs = parseFaqText(faqText);
    const payload = {
      ...page,
      slug,
      faqs,
      seo: {
        metaTitle: page.seo?.metaTitle || "",
        metaKeywords: page.seo?.metaKeywords || "",
        metaDescription: page.seo?.metaDescription || "",
      },
      isPublished: true,
    };
    const res = await fetch("/api/admin/pages", {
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
    const saved = data.item || payload;
    setItems((prev) => {
      const next = [...prev];
      const idx = next.findIndex((p) => p.slug === saved.slug);
      if (idx >= 0) next[idx] = { ...next[idx], ...saved };
      else next.push(saved);
      return next;
    });
    setPage((prev) => ({ ...prev, ...saved }));
    setFaqText(serializeFaqs(saved.faqs || faqs));
    setFaqPreview(saved.faqs || faqs);
    setMessage(`${saved.title || saved.slug} saved`);
  }

  if (!page) {
    return <p className="text-[13px] text-[#6c757d]">Loading CMS...</p>;
  }

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-[#222e3c]">CMS Pages</h1>
          <p className="mt-0.5 text-[12px] text-[#6c757d]">
            Manage H1, SEO, 3 content editors and FAQs for every site page.
          </p>
        </div>
        <Field label="Select page" className="min-w-[220px]">
          <select
            value={slug}
            onChange={(e) => selectPage(e.target.value)}
            className={inputClass}
          >
            {pageOptions.map((opt) => (
              <option key={opt.slug} value={opt.slug}>
                {opt.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <form onSubmit={onSave} className="space-y-4">
        <div className={cardClass}>
          <h2 className="mb-3 text-[14px] font-semibold text-[#222e3c]">
            Page information
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            <Field label="Page name">
              <input
                value={page.title || ""}
                onChange={(e) => setField("title", e.target.value)}
                className={inputClass}
                required
              />
            </Field>
            <Field label="H1 / Page heading">
              <input
                value={page.h1 || ""}
                onChange={(e) => setField("h1", e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Page URL">
              <input
                value={page.pageUrl || ""}
                onChange={(e) => setField("pageUrl", e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Meta title">
              <input
                value={page.seo?.metaTitle || ""}
                onChange={(e) => setSeo("metaTitle", e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Meta keywords">
              <input
                value={page.seo?.metaKeywords || ""}
                onChange={(e) => setSeo("metaKeywords", e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Meta description" className="md:col-span-2 xl:col-span-1">
              <textarea
                value={page.seo?.metaDescription || ""}
                onChange={(e) => setSeo("metaDescription", e.target.value)}
                rows={2}
                className="w-full rounded-md border border-[#dce3ee] bg-white px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
              />
            </Field>
          </div>
          <div className="mt-3">
            <Field label="Short description (under H1 — plain text)">
              <textarea
                value={page.shortDescription || ""}
                onChange={(e) => setField("shortDescription", e.target.value)}
                rows={2}
                className="w-full rounded-md border border-[#dce3ee] bg-white px-2.5 py-2 text-[13px] outline-none focus:border-[#3b7ddd]"
              />
            </Field>
          </div>
        </div>

        <div className={cardClass}>
          <h2 className="mb-3 text-[14px] font-semibold text-[#222e3c]">
            Description 1 — main page content
          </h2>
          <CkEditorField
            label="Editor 1"
            value={page.description1 || ""}
            onChange={(html) => setField("description1", html)}
          />
        </div>

        <div className={cardClass}>
          <h2 className="mb-3 text-[14px] font-semibold text-[#222e3c]">
            Description 2 — below CTA
          </h2>
          <CkEditorField
            label="Editor 2"
            value={page.description2 || ""}
            onChange={(html) => setField("description2", html)}
          />
        </div>

        <div className={cardClass}>
          <h2 className="mb-1 text-[14px] font-semibold text-[#222e3c]">
            Add multiple FAQs
          </h2>
          <p className="mb-3 text-[12px] text-[#6c757d]">
            Paste multiple questions and answers
          </p>
          <textarea
            value={faqText}
            onChange={(e) => setFaqText(e.target.value)}
            rows={10}
            placeholder={
              "Is Sweden a Schengen country?\nYes. A Schengen visa issued by Sweden also covers travel to other Schengen countries.\n\nHow much is the Sweden visa fee for Pakistanis?\nIt’s €90 for adults and €45 for children under 12."
            }
            className="w-full rounded-md border border-[#dce3ee] bg-white px-3 py-2.5 text-[13px] leading-6 outline-none focus:border-[#3b7ddd]"
          />
          <p className="mt-2 text-[11px] text-[#6c757d]">
            Question on one line, answer on next line(s). Blank line between each
            FAQ.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={previewFaqs}
              className="rounded-md border border-[#dce3ee] bg-white px-3 py-2 text-[12px] font-semibold text-[#3e4676] hover:bg-[#f5f7fb]"
            >
              Preview below
            </button>
          </div>
          {faqPreview.length ? (
            <div className="mt-3 space-y-2 rounded-md border border-[#e7ebf3] bg-[#f8fafc] p-3">
              {faqPreview.map((item, idx) => (
                <div key={`${item.q}-${idx}`} className="text-[12px]">
                  <p className="font-semibold text-[#222e3c]">Q: {item.q}</p>
                  <p className="mt-0.5 text-[#6c757d]">A: {item.a}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className={cardClass}>
          <h2 className="mb-3 text-[14px] font-semibold text-[#222e3c]">
            Description 3 — below inquiry form
          </h2>
          <CkEditorField
            label="Editor 3"
            value={page.description3 || ""}
            onChange={(html) => setField("description3", html)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-[#3b7ddd] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#326abc] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save page"}
          </button>
          {message ? (
            <p className="text-[12px] font-medium text-teal">{message}</p>
          ) : null}
        </div>
      </form>
    </div>
  );
}

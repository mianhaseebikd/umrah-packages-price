"use client";

import { useEffect, useState } from "react";

export default function AdminPagesPage() {
  const [page, setPage] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/pages")
      .then((r) => r.json())
      .then((data) => {
        const home = (data.items || []).find((p) => p.slug === "home");
        setPage(
          home || {
            slug: "home",
            title: "Home",
            seo: { metaTitle: "", metaDescription: "" },
            sections: {
              hero: { eyebrow: "", title: "", subtitle: "", ctaLabel: "", ctaHref: "/#packages" },
              packages: { eyebrow: "", title: "", subtitle: "" },
            },
          },
        );
      });
  }, []);

  function updateSection(section, key, value) {
    setPage((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [section]: {
          ...(prev.sections?.[section] || {}),
          [key]: value,
        },
      },
    }));
  }

  async function onSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/admin/pages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(page),
    });
    setSaving(false);
    if (!res.ok) {
      setMessage("Save failed");
      return;
    }
    setMessage("Home page content saved");
  }

  if (!page) {
    return <p className="text-sm text-muted">Loading CMS...</p>;
  }

  const hero = page.sections?.hero || {};
  const packages = page.sections?.packages || {};
  const durations = page.sections?.durations || {};
  const cities = page.sections?.cities || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-navy">CMS Pages</h1>
        <p className="mt-1 text-sm text-muted">
          Edit homepage section titles and SEO content.
        </p>
      </div>

      <form onSubmit={onSave} className="space-y-5">
        <div className="rounded-2xl border border-[#d7e0ea] bg-white p-5 shadow-[0_1px_2px_rgba(15,28,46,0.04)]">
          <h2 className="text-lg font-semibold text-navy">SEO</h2>
          <div className="mt-3 grid gap-3">
            <label className="text-sm">
              <span className="mb-1 block font-medium">Meta title</span>
              <input
                value={page.seo?.metaTitle || ""}
                onChange={(e) =>
                  setPage((p) => ({
                    ...p,
                    seo: { ...p.seo, metaTitle: e.target.value },
                  }))
                }
                className="h-10 w-full rounded-xl border border-border px-3 outline-none focus:border-teal"
              />
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium">Meta description</span>
              <textarea
                value={page.seo?.metaDescription || ""}
                onChange={(e) =>
                  setPage((p) => ({
                    ...p,
                    seo: { ...p.seo, metaDescription: e.target.value },
                  }))
                }
                rows={3}
                className="w-full rounded-xl border border-border px-3 py-2 outline-none focus:border-teal"
              />
            </label>
          </div>
        </div>

        {[
          ["hero", "Hero", hero, ["eyebrow", "title", "subtitle", "ctaLabel", "ctaHref"]],
          ["packages", "Packages section", packages, ["eyebrow", "title", "subtitle"]],
          ["durations", "Duration section", durations, ["eyebrow", "title", "subtitle"]],
          ["cities", "Cities section", cities, ["eyebrow", "title", "subtitle"]],
        ].map(([key, label, values, fields]) => (
          <div key={key} className="rounded-2xl border border-[#d7e0ea] bg-white p-5 shadow-[0_1px_2px_rgba(15,28,46,0.04)]">
            <h2 className="text-lg font-semibold text-navy">{label}</h2>
            <div className="mt-3 grid gap-3">
              {fields.map((field) => (
                <label key={field} className="text-sm">
                  <span className="mb-1 block font-medium capitalize">{field}</span>
                  {field === "subtitle" ? (
                    <textarea
                      value={values[field] || ""}
                      onChange={(e) => updateSection(key, field, e.target.value)}
                      rows={2}
                      className="w-full rounded-xl border border-border px-3 py-2 outline-none focus:border-teal"
                    />
                  ) : (
                    <input
                      value={values[field] || ""}
                      onChange={(e) => updateSection(key, field, e.target.value)}
                      className="h-10 w-full rounded-xl border border-border px-3 outline-none focus:border-teal"
                    />
                  )}
                </label>
              ))}
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save CMS content"}
        </button>
        {message ? <p className="text-sm text-teal">{message}</p> : null}
      </form>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

export default function AdminSettingsPage() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => setForm(data.item));
  }, []);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (!res.ok) {
      setMessage("Save failed");
      return;
    }
    setMessage("Settings saved");
  }

  if (!form) return <p className="text-sm text-muted">Loading settings...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-navy">Settings</h1>
        <p className="mt-1 text-sm text-muted">Site contact and brand details.</p>
      </div>

      <form onSubmit={onSave} className="space-y-4 rounded-2xl border border-[#d7e0ea] bg-white p-5 shadow-[0_1px_2px_rgba(15,28,46,0.04)]">
        {[
          ["siteName", "Site name"],
          ["tagline", "Tagline"],
          ["phone", "Phone"],
          ["whatsapp", "WhatsApp"],
          ["email", "Email"],
          ["address", "Address"],
          ["ctaLabel", "CTA label"],
        ].map(([key, label]) => (
          <label key={key} className="block text-sm">
            <span className="mb-1 block font-medium text-navy">{label}</span>
            <input
              value={form[key] || ""}
              onChange={(e) => setField(key, e.target.value)}
              className="h-10 w-full rounded-xl border border-border px-3 outline-none focus:border-teal"
            />
          </label>
        ))}

        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save settings"}
        </button>
        {message ? <p className="text-sm text-teal">{message}</p> : null}
      </form>
    </div>
  );
}

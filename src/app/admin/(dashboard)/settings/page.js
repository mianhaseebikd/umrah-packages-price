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
        <h1 className="text-lg font-semibold text-[#222e3c]">Settings</h1>
        <p className="mt-0.5 text-[12px] text-[#6c757d]">
          Site contact and brand details.
        </p>
      </div>

      <form onSubmit={onSave} className="space-y-4 rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {[
          ["siteName", "Site name"],
          ["tagline", "Tagline"],
          ["phone", "Phone"],
          ["whatsapp", "WhatsApp"],
          ["email", "Email"],
          ["address", "Address"],
          ["ctaLabel", "CTA label"],
        ].map(([key, label]) => (
          <label key={key} className={`block text-[12px] ${key === "tagline" || key === "address" ? "md:col-span-2 xl:col-span-3" : ""}`}>
            <span className="mb-1 block font-semibold text-[#3e4676]">{label}</span>
            <input
              value={form[key] || ""}
              onChange={(e) => setField(key, e.target.value)}
              className="h-9 w-full rounded-md border border-[#dce3ee] px-2.5 text-[13px] outline-none focus:border-[#3b7ddd]"
            />
          </label>
        ))}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-[#3b7ddd] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#326abc] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save settings"}
        </button>
        {message ? <p className="text-[12px] text-teal">{message}</p> : null}
      </form>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const emptyForm = {
  slug: "",
  title: "",
  image: "/images/packages/makkah-1.jpg",
  pricePerPerson: 250000,
  originalPrice: 300000,
  duration: "7 Days / 6 Nights",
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
  isPopular: false,
  isActive: true,
  sortOrder: 0,
};

export default function AdminPackagesPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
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
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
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
      includes: String(form.includes)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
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
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold text-[#222e3c]">Packages</h1>
        <p className="mt-0.5 text-[12px] text-[#6c757d]">
          Create and edit Umrah packages shown on the homepage.
        </p>
      </div>

      <form onSubmit={onSave} className="space-y-4 rounded-2xl border border-[#d7e0ea] bg-white p-5 shadow-[0_1px_2px_rgba(15,28,46,0.04)]">
        <h2 className="text-lg font-semibold text-navy">
          {editingId ? "Edit package" : "Add package"}
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {[
            ["title", "Title"],
            ["slug", "Slug"],
            ["duration", "Duration"],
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
          ].map(([key, label]) => (
            <label key={key} className="block text-sm">
              <span className="mb-1 block font-medium text-navy">{label}</span>
              <input
                value={form[key] ?? ""}
                onChange={(e) => setField(key, e.target.value)}
                className="h-10 w-full rounded-xl border border-border px-3 text-sm outline-none focus:border-teal"
                required={["title", "slug", "duration"].includes(key)}
              />
            </label>
          ))}
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-navy">Price / person</span>
            <input
              type="number"
              value={form.pricePerPerson}
              onChange={(e) => setField("pricePerPerson", e.target.value)}
              className="h-10 w-full rounded-xl border border-border px-3 text-sm outline-none focus:border-teal"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-navy">Original price</span>
            <input
              type="number"
              value={form.originalPrice}
              onChange={(e) => setField("originalPrice", e.target.value)}
              className="h-10 w-full rounded-xl border border-border px-3 text-sm outline-none focus:border-teal"
            />
          </label>
          <label className="block text-sm md:col-span-2 xl:col-span-3">
            <span className="mb-1 block font-medium text-navy">Includes (comma separated)</span>
            <input
              value={form.includes}
              onChange={(e) => setField("includes", e.target.value)}
              className="h-10 w-full rounded-xl border border-border px-3 text-sm outline-none focus:border-teal"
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

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Update package" : "Create package"}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-navy"
            >
              Cancel
            </button>
          ) : null}
        </div>
        {message ? <p className="text-sm text-teal">{message}</p> : null}
      </form>

      <div className="overflow-hidden rounded-2xl border border-[#d7e0ea] bg-white shadow-[0_1px_2px_rgba(15,28,46,0.04)]">
        <div className="border-b border-[#d7e0ea] px-5 py-4">
          <h2 className="font-semibold text-navy">All packages ({items.length})</h2>
        </div>
        {loading ? (
          <p className="p-5 text-sm text-muted">Loading...</p>
        ) : (
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-navy">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">
                    {item.duration} · {item.departureCity} · Rs{" "}
                    {Number(item.pricePerPerson).toLocaleString("en-PK")}
                    {!item.isActive ? " · Inactive" : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="rounded-lg bg-light-blue px-3 py-1.5 text-sm font-medium text-navy"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item._id)}
                    className="rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700"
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

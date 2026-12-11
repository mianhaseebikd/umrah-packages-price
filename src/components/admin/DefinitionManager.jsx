"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const inputClass =
  "h-8 w-full rounded-md border border-[#dce3ee] px-2.5 text-sm outline-none focus:border-teal";

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function DefinitionManager({ type, title, description }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    label: "",
    sortOrder: 1,
    image: "",
  });

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/admin/definitions?type=${type}`);
    const data = await res.json();
    setItems(data.items || []);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  function reset() {
    setEditingId(null);
    setForm({
      label: "",
      sortOrder: (items[items.length - 1]?.sortOrder || items.length) + 1,
      image: "",
    });
    setMessage("");
  }

  function startEdit(item) {
    setEditingId(item._id);
    setForm({
      label: item.label || "",
      sortOrder: item.sortOrder || 0,
      image: item.image || item.meta?.image || "",
    });
    setMessage("");
  }

  async function onUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("folder", `definitions/${type}`);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body,
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Upload failed");
        return;
      }
      setForm((prev) => ({ ...prev, image: data.path }));
    } catch {
      setMessage("Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function onSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const label = form.label.trim();
    const slug = slugify(label);
    const payload = {
      type,
      label,
      value: label,
      slug: slug || `item-${Date.now()}`,
      sortOrder: Number(form.sortOrder) || 0,
      image: form.image || "",
      isActive: true,
      meta: { image: form.image || "" },
    };

    // Preserve meaningful values for package dropdowns on known stars
    if (type === "star") {
      if (/3\s*star/i.test(label)) payload.value = "3 Star";
      else if (/4\s*star/i.test(label)) payload.value = "4 Star";
      else if (/5\s*star/i.test(label)) payload.value = "5 Star";
      else if (/luxury/i.test(label)) payload.value = "Luxury";
      else if (/economy/i.test(label)) payload.value = "Economy";
      else if (/family/i.test(label)) payload.value = "Family";
      else if (/couple/i.test(label)) payload.value = "Couple";
      else if (/group/i.test(label)) payload.value = "Group";
      else if (/custom/i.test(label)) payload.value = "Customized";
    }
    if (type === "duration") {
      const days = Number(String(label).match(/(\d+)/)?.[1] || 0);
      if (days) {
        payload.value = `${days} Days / ${Math.max(days - 1, 0)} Nights`;
        payload.meta = { ...payload.meta, days, nights: Math.max(days - 1, 0) };
        payload.slug = `${days}-days`;
      }
    }
    if (type === "month") {
      const months = [
        "january","february","march","april","may","june",
        "july","august","september","october","november","december",
      ];
      const idx = months.findIndex((m) => label.toLowerCase().includes(m));
      if (/all/i.test(label)) {
        payload.value = "all";
        payload.slug = "all";
      } else if (idx >= 0) {
        payload.value = String(idx + 1).padStart(2, "0");
        payload.slug = payload.value;
        payload.meta = { ...payload.meta, label, short: label.slice(0, 3) };
      }
    }
    if (type === "city") {
      payload.value = label;
      payload.slug = slugify(label);
    }

    const res = await fetch(
      editingId ? `/api/admin/definitions/${editingId}` : "/api/admin/definitions",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    setSaving(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setMessage(data.error || "Save failed");
      return;
    }
    setMessage(editingId ? "Updated" : "Added");
    reset();
    await load();
  }

  async function onDelete(id) {
    if (!confirm("Delete this option?")) return;
    await fetch(`/api/admin/definitions/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-base font-semibold text-[#222e3c]">{title}</h1>
        <p className="mt-0.5 text-sm text-[#6c757d]">{description}</p>
      </div>

      <form
        onSubmit={onSave}
        className="space-y-3 rounded-lg border border-[#e7ebf3] bg-white p-4"
      >
        <h2 className="text-sm font-semibold text-[#222e3c]">
          {editingId ? "Edit" : "Add new"}
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="block md:col-span-1">
            <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
              Name
            </span>
            <input
              className={inputClass}
              value={form.label}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, label: e.target.value }))
              }
              required
              placeholder="e.g. Economy Package"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
              Short order
            </span>
            <input
              type="number"
              className={inputClass}
              value={form.sortOrder}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, sortOrder: e.target.value }))
              }
              required
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
              Image upload
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={onUpload}
              className="block w-full text-sm text-[#3e4676] file:mr-3 file:rounded-md file:border-0 file:bg-[#eef6f8] file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-teal"
            />
            <p className="mt-1 text-sm text-[#6c757d]">
              {uploading
                ? "Uploading..."
                : "JPG/PNG/WEBP · saved in /public/images/uploads"}
            </p>
          </label>
        </div>

        {form.image ? (
          <div className="flex items-center gap-3">
            <div className="relative h-16 w-24 overflow-hidden rounded-md border border-[#e7ebf3] bg-[#f5f7fb]">
              <Image
                src={form.image}
                alt="Preview"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <p className="break-all text-sm text-[#6c757d]">{form.image}</p>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={saving || uploading}
            className="rounded-md bg-teal px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Update" : "Add"}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={reset}
              className="rounded-md border border-[#dce3ee] px-4 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
          ) : null}
        </div>
        {message ? <p className="text-sm text-teal">{message}</p> : null}
      </form>

      <div className="rounded-lg border border-[#e7ebf3] bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-[#222e3c]">
          All options ({items.length})
        </h2>
        {loading ? (
          <p className="text-sm text-[#6c757d]">Loading...</p>
        ) : (
          <div className="divide-y divide-[#e7ebf3]">
            {items.map((item) => {
              const img = item.image || item.meta?.image || "";
              return (
                <div
                  key={item._id}
                  className="flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md border border-[#e7ebf3] bg-[#f5f7fb]">
                      {img ? (
                        <Image
                          src={img}
                          alt={item.label}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      ) : null}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#222e3c]">
                        {item.label}
                      </p>
                      <p className="text-sm text-[#6c757d]">
                        Order: {item.sortOrder}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="rounded-md bg-[#eef6f8] px-3 py-1.5 text-sm font-medium text-teal"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item._id)}
                      className="rounded-md bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

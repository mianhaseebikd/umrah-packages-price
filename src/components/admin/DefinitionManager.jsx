"use client";

import { useEffect, useState } from "react";

const inputClass =
  "h-8 w-full rounded-md border border-[#dce3ee] px-2.5 text-sm outline-none focus:border-teal";

export default function DefinitionManager({
  type,
  title,
  description,
  fieldsHint = "",
  extraFields = [],
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    label: "",
    value: "",
    slug: "",
    sortOrder: 0,
    isActive: true,
    meta: {},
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
      value: "",
      slug: "",
      sortOrder: items.length + 1,
      isActive: true,
      meta: {},
    });
  }

  function startEdit(item) {
    setEditingId(item._id);
    setForm({
      label: item.label || "",
      value: item.value || "",
      slug: item.slug || "",
      sortOrder: item.sortOrder || 0,
      isActive: item.isActive !== false,
      meta: item.meta || {},
    });
  }

  function setMeta(key, value) {
    setForm((prev) => ({
      ...prev,
      meta: { ...(prev.meta || {}), [key]: value },
    }));
  }

  async function onSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const payload = {
      type,
      label: form.label.trim(),
      value: form.value.trim() || form.label.trim(),
      slug: form.slug.trim(),
      sortOrder: Number(form.sortOrder) || 0,
      isActive: form.isActive,
      meta: form.meta || {},
    };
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
        {fieldsHint ? (
          <p className="mt-1 text-sm text-[#6c757d]">{fieldsHint}</p>
        ) : null}
      </div>

      <form
        onSubmit={onSave}
        className="space-y-3 rounded-lg border border-[#e7ebf3] bg-white p-4"
      >
        <h2 className="text-sm font-semibold text-[#222e3c]">
          {editingId ? "Edit option" : "Add option"}
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          <label>
            <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
              Label
            </span>
            <input
              className={inputClass}
              value={form.label}
              onChange={(e) => {
                const label = e.target.value;
                setForm((prev) => ({
                  ...prev,
                  label,
                  value: prev.value || label,
                }));
              }}
              required
            />
          </label>
          <label>
            <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
              Value (used in packages)
            </span>
            <input
              className={inputClass}
              value={form.value}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, value: e.target.value }))
              }
              required
            />
          </label>
          <label>
            <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
              Slug
            </span>
            <input
              className={inputClass}
              value={form.slug}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, slug: e.target.value }))
              }
              placeholder="auto if empty"
            />
          </label>
          <label>
            <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
              Sort order
            </span>
            <input
              type="number"
              className={inputClass}
              value={form.sortOrder}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, sortOrder: e.target.value }))
              }
            />
          </label>
          {extraFields.map((field) => (
            <label key={field.key}>
              <span className="mb-1 block text-sm font-semibold text-[#3e4676]">
                {field.label}
              </span>
              <input
                type={field.inputType || "text"}
                className={inputClass}
                value={form.meta?.[field.key] ?? ""}
                onChange={(e) =>
                  setMeta(
                    field.key,
                    field.inputType === "number"
                      ? Number(e.target.value)
                      : e.target.value,
                  )
                }
              />
            </label>
          ))}
        </div>
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={Boolean(form.isActive)}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, isActive: e.target.checked }))
            }
          />
          Active
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={saving}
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
            {items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-[#222e3c]">
                    {item.label}
                  </p>
                  <p className="text-sm text-[#6c757d]">
                    value: {item.value}
                    {item.meta?.days ? ` · ${item.meta.days} days` : ""}
                    {!item.isActive ? " · Inactive" : ""}
                  </p>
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

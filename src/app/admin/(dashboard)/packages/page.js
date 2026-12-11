"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminPackagesListPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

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

  async function onDelete(id) {
    if (!confirm("Delete this package?")) return;
    await fetch(`/api/admin/packages/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-base font-semibold text-[#222e3c]">
            All Packages
          </h1>
          <p className="mt-0.5 text-sm text-[#6c757d]">
            Manage live Umrah package listings.
          </p>
        </div>
        <Link
          href="/admin/packages/new"
          className="rounded-md bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-teal-hover"
        >
          Add New Package
        </Link>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#e7ebf3] bg-white">
        <div className="border-b border-[#e7ebf3] px-4 py-3">
          <h2 className="text-sm font-semibold text-[#222e3c]">
            Packages ({items.length})
          </h2>
        </div>
        {loading ? (
          <p className="p-4 text-sm text-[#6c757d]">Loading...</p>
        ) : items.length === 0 ? (
          <p className="p-4 text-sm text-[#6c757d]">
            No packages yet. Seed from Dashboard or add a new package.
          </p>
        ) : (
          <div className="divide-y divide-[#e7ebf3]">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-[#222e3c]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[#6c757d]">
                    {item.duration} · {item.departureCity} · {item.hotelCategory}{" "}
                    · Rs {Number(item.pricePerPerson).toLocaleString("en-PK")}
                    {!item.isActive ? " · Inactive" : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/packages/edit/${item._id}`}
                    className="rounded-md bg-[#eef6f8] px-3 py-1.5 text-sm font-medium text-teal"
                  >
                    Edit
                  </Link>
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

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ packages: 0, pages: 0 });
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const [packagesRes, pagesRes] = await Promise.all([
      fetch("/api/admin/packages"),
      fetch("/api/admin/pages"),
    ]);
    const packagesData = await packagesRes.json();
    const pagesData = await pagesRes.json();
    setStats({
      packages: packagesData.items?.length || 0,
      pages: pagesData.items?.length || 0,
    });
  }

  useEffect(() => {
    load();
  }, []);

  async function seed(reset = false) {
    setSeeding(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/seed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Seed failed");
        return;
      }
      setMessage(
        `Seeded ${data.packages} packages + CMS home page from Trips.pk / umrah-packages.pk research.`,
      );
      await load();
    } catch {
      setMessage("Seed failed");
    } finally {
      setSeeding(false);
    }
  }

  const cards = [
    { label: "Packages", value: stats.packages, href: "/admin/packages" },
    { label: "CMS Pages", value: stats.pages, href: "/admin/pages" },
    { label: "Settings", value: "Site", href: "/admin/settings" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-navy">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Manage live Umrah content for the public website.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="card-shadow rounded-2xl bg-white p-5 transition-shadow hover:shadow-md"
          >
            <p className="text-sm text-muted">{card.label}</p>
            <p className="mt-2 text-3xl font-bold text-navy">{card.value}</p>
          </Link>
        ))}
      </div>

      <div className="card-shadow rounded-2xl bg-white p-5">
        <h2 className="text-lg font-semibold text-navy">Import researched content</h2>
        <p className="mt-1 text-sm text-muted">
          Loads real-style packages and home CMS copy researched from
          umrah-packages.pk and trips.pk (Dec 2026 price guidance).
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={seeding}
            onClick={() => seed(false)}
            className="rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
          >
            {seeding ? "Seeding..." : "Seed / update content"}
          </button>
          <button
            type="button"
            disabled={seeding}
            onClick={() => seed(true)}
            className="rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:bg-light-blue disabled:opacity-60"
          >
            Reset & reseed
          </button>
        </div>
        {message ? <p className="mt-3 text-sm text-teal">{message}</p> : null}
      </div>
    </div>
  );
}

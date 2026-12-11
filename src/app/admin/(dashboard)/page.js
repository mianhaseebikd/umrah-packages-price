"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, FileText, Layers, Package, Settings } from "lucide-react";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    packages: 0,
    pages: 0,
    hotels: 0,
    landings: 0,
  });
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const [packagesRes, pagesRes, hotelsRes, landingsRes] = await Promise.all([
      fetch("/api/admin/packages"),
      fetch("/api/admin/pages"),
      fetch("/api/admin/hotels"),
      fetch("/api/admin/landings"),
    ]);
    const packagesData = await packagesRes.json();
    const pagesData = await pagesRes.json();
    const hotelsData = await hotelsRes.json();
    const landingsData = await landingsRes.json();
    setStats({
      packages: packagesData.items?.length || 0,
      pages: pagesData.items?.length || 0,
      hotels: hotelsData.items?.length || 0,
      landings: landingsData.items?.length || 0,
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
        `Seeded ${data.packages} packages, ${data.hotels} hotels, ${data.landings} category pages, ${data.definitions || 0} package definitions, ${data.pages} CMS pages.`,
      );
      await load();
    } catch {
      setMessage("Seed failed");
    } finally {
      setSeeding(false);
    }
  }

  const cards = [
    {
      label: "Total packages",
      value: stats.packages,
      href: "/admin/packages",
      Icon: Package,
    },
    {
      label: "Total hotels",
      value: stats.hotels,
      href: "/admin/hotels",
      Icon: Building2,
    },
    {
      label: "Category pages",
      value: stats.landings,
      href: "/admin/landings",
      Icon: Layers,
    },
    {
      label: "CMS pages",
      value: stats.pages,
      href: "/admin/pages",
      Icon: FileText,
    },
    {
      label: "Settings",
      value: "Site",
      href: "/admin/settings",
      Icon: Settings,
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-base font-semibold text-[#222e3c]">Dashboard</h1>
          <p className="mt-0.5 text-sm text-[#6c757d]">
            Full catalog + CMS control — packages, hotels, categories and pages.
          </p>
        </div>
        <Link
          href="/admin/landings"
          className="rounded-md bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-teal-hover"
        >
          Open categories
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map(({ label, value, href, Icon }) => (
          <Link
            key={label}
            href={href}
            className="rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)] transition-shadow hover:shadow-[0_6px_16px_rgba(34,46,60,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[#6c757d]">{label}</p>
                <p className="admin-stat mt-1.5 font-bold tracking-tight text-[#222e3c]">
                  {value}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#eef6f8] text-teal">
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)] sm:p-5">
        <h2 className="text-sm font-semibold text-[#222e3c]">
          Import all site content into DB
        </h2>
        <p className="mt-1 max-w-3xl text-sm leading-5 text-[#6c757d]">
          Seeds all packages, hotels (with galleries), category/day/month/city
          landings, CMS pages and settings into MongoDB for full admin control.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={seeding}
            onClick={() => seed(false)}
            className="rounded-md bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-60"
          >
            {seeding ? "Seeding..." : "Seed / update all content"}
          </button>
          <button
            type="button"
            disabled={seeding}
            onClick={() => seed(true)}
            className="rounded-md border border-[#dce3ee] bg-white px-3 py-2 text-sm font-semibold text-[#3e4676] hover:bg-[#f5f7fb] disabled:opacity-60"
          >
            Reset & reseed
          </button>
        </div>
        {message ? <p className="mt-2 text-sm text-teal">{message}</p> : null}
      </div>
    </div>
  );
}

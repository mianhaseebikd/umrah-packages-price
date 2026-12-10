"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Package, Settings } from "lucide-react";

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
        `Seeded ${data.packages} packages + ${data.pages || "CMS"} pages.`,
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
      hint: "Live package listings",
    },
    {
      label: "Total CMS pages",
      value: stats.pages,
      href: "/admin/pages",
      Icon: FileText,
      hint: "Editable site pages",
    },
    {
      label: "Settings",
      value: "Site",
      href: "/admin/settings",
      Icon: Settings,
      hint: "Contact & brand config",
    },
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-[#222e3c]">Dashboard</h1>
          <p className="mt-0.5 text-[12px] text-[#6c757d]">
            Manage live Umrah content for the public website.
          </p>
        </div>
        <Link
          href="/admin/pages"
          className="rounded-md bg-[#3b7ddd] px-3 py-2 text-[12px] font-semibold text-white hover:bg-[#326abc]"
        >
          Open CMS Pages
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {cards.map(({ label, value, href, Icon, hint }) => (
          <Link
            key={label}
            href={href}
            className="rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)] transition-shadow hover:shadow-[0_6px_16px_rgba(34,46,60,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-medium text-[#6c757d]">{label}</p>
                <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#222e3c]">
                  {value}
                </p>
                <p className="mt-1 text-[11px] text-[#6c757d]">{hint}</p>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8f1fb] text-[#3b7ddd]">
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="rounded-lg border border-[#e7ebf3] bg-white p-4 shadow-[0_1px_2px_rgba(34,46,60,0.04)] sm:p-5">
        <h2 className="text-[14px] font-semibold text-[#222e3c]">
          Import researched content
        </h2>
        <p className="mt-1 max-w-3xl text-[12px] leading-5 text-[#6c757d]">
          Loads packages and CMS pages (Home, About, Contact, Umrah, Hotels,
          Guides, Terms, Privacy) with H1, SEO, editors and FAQs.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={seeding}
            onClick={() => seed(false)}
            className="rounded-md bg-[#3b7ddd] px-3 py-2 text-[12px] font-semibold text-white hover:bg-[#326abc] disabled:opacity-60"
          >
            {seeding ? "Seeding..." : "Seed / update content"}
          </button>
          <button
            type="button"
            disabled={seeding}
            onClick={() => seed(true)}
            className="rounded-md border border-[#dce3ee] bg-white px-3 py-2 text-[12px] font-semibold text-[#3e4676] hover:bg-[#f5f7fb] disabled:opacity-60"
          >
            Reset & reseed
          </button>
        </div>
        {message ? <p className="mt-2 text-[12px] text-teal">{message}</p> : null}
      </div>
    </div>
  );
}

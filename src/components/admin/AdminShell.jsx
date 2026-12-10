"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/packages", label: "Packages", Icon: Package },
  { href: "/admin/pages", label: "CMS Pages", Icon: FileText },
  { href: "/admin/settings", label: "Settings", Icon: Settings },
];

export default function AdminShell({ children, user }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen w-full bg-[#eef2f6] font-sans text-navy">
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col bg-[#0f1c2e] text-white md:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <Image
            src="/images/logo-white.png"
            alt="Admin"
            width={170}
            height={56}
            className="h-10 w-auto object-contain"
          />
          <p className="mt-2 text-[11px] font-medium tracking-wide text-white/55 uppercase">
            Content Admin
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV.map(({ href, label, Icon }) => {
            const active =
              href === "/admin" ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-teal text-white hover:text-white"
                    : "text-white/75 hover:bg-white/8 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2.1} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3">
          <p className="truncate px-2 text-xs text-white/50">{user?.email}</p>
          <button
            type="button"
            onClick={logout}
            className="mt-2 flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#d7e0ea] bg-white px-4 py-3 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold text-navy">
              UmrahPackagePrice Admin
            </p>
            <p className="text-xs text-muted">
              Manage packages, pages and site settings
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d7e0ea] bg-white px-3 py-1.5 text-sm font-medium text-navy transition-colors hover:border-teal hover:text-teal"
            >
              View site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="rounded-lg bg-navy px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-hover md:hidden"
            >
              Logout
            </button>
          </div>
        </header>

        <nav className="flex gap-1 overflow-x-auto border-b border-[#d7e0ea] bg-[#0f1c2e] px-3 py-2 md:hidden">
          {NAV.map(({ href, label }) => {
            const active =
              href === "/admin"
                ? pathname === href
                : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium",
                  active
                    ? "bg-teal text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

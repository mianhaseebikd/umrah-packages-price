"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Building2,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Layers,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/packages", label: "Packages", Icon: Package },
  { href: "/admin/hotels", label: "Hotels", Icon: Building2 },
  { href: "/admin/landings", label: "Categories", Icon: Layers },
  { href: "/admin/pages", label: "CMS Pages", Icon: FileText },
  { href: "/admin/settings", label: "Settings", Icon: Settings },
];

export default function AdminShell({ children, user }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen w-full bg-[#f5f7fb] font-sans text-[#3e4676]">
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col bg-[#222e3c] text-white transition-[width] duration-200 md:flex",
          collapsed ? "w-[72px]" : "w-[250px]",
        )}
      >
        <div className="flex h-14 items-center gap-2 border-b border-white/10 px-3">
          <Image
            src="/images/logo-white.png"
            alt="Admin"
            width={collapsed ? 36 : 150}
            height={40}
            className={cn(
              "object-contain",
              collapsed ? "h-8 w-8" : "h-8 w-auto",
            )}
          />
          {!collapsed ? (
            <span className="truncate text-[11px] font-semibold tracking-wide text-white/55 uppercase">
              Admin
            </span>
          ) : null}
        </div>

        {!collapsed ? (
          <div className="flex items-center gap-2 border-b border-white/10 px-3 py-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal/25 text-xs font-semibold text-teal">
              {(user?.email || "A").slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                Site Admin
              </p>
              <p className="truncate text-[11px] text-white/50">{user?.email}</p>
            </div>
          </div>
        ) : null}

        <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
          {NAV.map(({ href, label, Icon }) => {
            const active =
              href === "/admin" ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                title={label}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors",
                  active
                    ? "bg-[#3b7ddd] text-white"
                    : "text-white/70 hover:bg-white/8 hover:text-white",
                  collapsed && "justify-center px-2",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                {!collapsed ? label : null}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-2">
          <button
            type="button"
            onClick={logout}
            className={cn(
              "flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-[13px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white",
              collapsed && "justify-center px-2",
            )}
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
            {!collapsed ? "Logout" : null}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-[#e7ebf3] bg-white px-3 sm:px-4">
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#e7ebf3] text-[#6c757d] hover:bg-[#f5f7fb] md:inline-flex"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="relative hidden min-w-0 flex-1 md:block md:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9aa3b2]" />
            <input
              type="search"
              placeholder="Search admin..."
              className="h-9 w-full rounded-md border border-[#e7ebf3] bg-[#f5f7fb] pr-3 pl-8 text-[13px] outline-none focus:border-[#3b7ddd]"
            />
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#e7ebf3] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#3e4676] hover:border-[#3b7ddd] hover:text-[#3b7ddd]"
            >
              View site
              <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              className="relative hidden h-9 w-9 items-center justify-center rounded-md border border-[#e7ebf3] text-[#6c757d] hover:bg-[#f5f7fb] sm:inline-flex"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#3b7ddd]" />
            </button>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e8f1fb] text-[#3b7ddd]">
              <UserRound className="h-4 w-4" />
            </span>
            <button
              type="button"
              onClick={logout}
              className="rounded-md bg-[#222e3c] px-2.5 py-1.5 text-[12px] font-medium text-white hover:bg-teal md:hidden"
            >
              Logout
            </button>
          </div>
        </header>

        <nav className="flex gap-1 overflow-x-auto border-b border-[#e7ebf3] bg-[#222e3c] px-2 py-1.5 md:hidden">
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
                  "whitespace-nowrap rounded-md px-2.5 py-1.5 text-[12px] font-medium",
                  active
                    ? "bg-[#3b7ddd] text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white",
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 p-3 sm:p-4 lg:p-5">{children}</main>
      </div>
    </div>
  );
}

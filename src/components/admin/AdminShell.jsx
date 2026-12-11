"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Building2,
  ChevronDown,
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

function UserMenu({ user, logout, align = "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const initial = (user?.email || "A").slice(0, 1).toUpperCase();

  useEffect(() => {
    function onDocClick(e) {
      if (!ref.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Account menu"
        className={cn(
          "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d7e0ea] bg-[#eef6f8] text-navy transition-colors hover:border-teal hover:text-teal",
          open && "border-teal text-teal",
        )}
      >
        <UserRound className="h-4 w-4" />
      </button>

      {open ? (
        <div
          className={cn(
            "absolute top-[calc(100%+8px)] z-50 w-56 overflow-hidden rounded-xl border border-[#d7e0ea] bg-white shadow-[0_10px_30px_rgba(20,45,78,0.12)]",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          <div className="flex items-center gap-2.5 border-b border-[#eef2f6] bg-[#f8fbfc] px-3 py-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-white">
              {initial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-navy">
                Site Admin
              </p>
              <p className="truncate text-[11px] text-muted">{user?.email}</p>
            </div>
          </div>
          <div className="p-1.5">
            <Link
              href="/admin/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-navy hover:bg-[#eef6f8] hover:text-teal"
            >
              <Settings className="h-4 w-4 text-teal" />
              Settings
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SidebarUserMenu({ user, logout, collapsed }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const initial = (user?.email || "A").slice(0, 1).toUpperCase();

  useEffect(() => {
    function onDocClick(e) {
      if (!ref.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div className="relative border-b border-white/10 p-2" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/8",
          collapsed && "justify-center px-0",
          open && "bg-white/8",
        )}
      >
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal/25 text-xs font-semibold text-teal">
          {initial}
        </span>
        {!collapsed ? (
          <>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                Site Admin
              </p>
              <p className="truncate text-[11px] text-white/50">{user?.email}</p>
            </div>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 shrink-0 text-white/50 transition-transform",
                open && "rotate-180",
              )}
            />
          </>
        ) : null}
      </button>

      {open ? (
        <div className="absolute top-[calc(100%-4px)] left-2 z-50 w-[220px] overflow-hidden rounded-xl border border-white/10 bg-[#0f1c2e] shadow-xl">
          <div className="p-1.5">
            <Link
              href="/admin/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-white/80 hover:bg-white/8 hover:text-white"
            >
              <Settings className="h-4 w-4 text-teal" />
              Settings
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-red-400 hover:bg-red-500/10"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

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
    <div className="flex min-h-screen w-full bg-[#eef2f6] font-sans text-navy">
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col bg-[#0f1c2e] text-white transition-[width] duration-200 md:flex",
          collapsed ? "w-[72px]" : "w-[250px]",
        )}
      >
        <div className="flex h-14 items-center border-b border-white/10 px-3">
          <Image
            src="/images/logo-white.png"
            alt="UmrahPackagePrice Admin"
            width={collapsed ? 36 : 170}
            height={40}
            className={cn(
              "object-contain",
              collapsed ? "h-8 w-8" : "h-8 w-auto",
            )}
          />
        </div>

        <SidebarUserMenu user={user} logout={logout} collapsed={collapsed} />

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
                    ? "bg-teal text-white"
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
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-[#d7e0ea] bg-white px-3 sm:px-4">
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#d7e0ea] text-muted hover:border-teal hover:text-teal md:inline-flex"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="relative hidden min-w-0 flex-1 md:block md:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9aa3b2]" />
            <input
              type="search"
              placeholder="Search admin..."
              className="h-9 w-full rounded-md border border-[#d7e0ea] bg-[#eef2f6] pr-3 pl-8 text-[13px] outline-none focus:border-teal"
            />
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d7e0ea] bg-white px-2.5 py-1.5 text-[12px] font-medium text-navy hover:border-teal hover:text-teal"
            >
              View site
              <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              className="relative hidden h-9 w-9 items-center justify-center rounded-md border border-[#d7e0ea] text-muted hover:border-teal hover:text-teal sm:inline-flex"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-teal" />
            </button>
            <UserMenu user={user} logout={logout} />
          </div>
        </header>

        <nav className="flex gap-1 overflow-x-auto border-b border-[#d7e0ea] bg-[#0f1c2e] px-2 py-1.5 md:hidden">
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
                    ? "bg-teal text-white"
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

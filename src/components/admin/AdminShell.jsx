"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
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
    <div className="min-h-screen bg-[#fffbf3] font-sans text-navy">
      <div className="mx-auto flex min-h-screen max-w-[1400px]">
        <aside className="relative hidden w-64 shrink-0 border-r border-border bg-white md:block">
          <div className="border-b border-border px-5 py-5">
            <Image
              src="/images/logo.png"
              alt="Admin"
              width={160}
              height={56}
              className="h-10 w-auto object-contain"
            />
            <p className="mt-2 text-xs font-medium text-muted">Content Admin</p>
          </div>
          <nav className="space-y-1 p-3">
            {NAV.map(({ href, label, Icon }) => {
              const active =
                href === "/admin" ? pathname === href : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-teal text-white hover:text-white"
                      : "text-navy hover:bg-light-blue hover:text-navy",
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.1} />
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="absolute bottom-0 left-0 hidden w-64 border-t border-border bg-white p-3 md:block">
            <p className="truncate px-2 text-xs text-muted">{user?.email}</p>
            <button
              type="button"
              onClick={logout}
              className="mt-2 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-navy hover:bg-light-blue"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-border bg-white px-4 py-3 md:px-6">
            <div>
              <p className="text-sm font-semibold text-navy">UmrahPackagePrice Admin</p>
              <p className="text-xs text-muted">Manage packages, pages and site settings</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="rounded-lg px-3 py-1.5 text-sm text-muted hover:text-teal-hover"
              >
                View site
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

          <nav className="flex gap-1 overflow-x-auto border-b border-border bg-white px-3 py-2 md:hidden">
            {NAV.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "whitespace-nowrap rounded-lg px-3 py-1.5 text-sm",
                  pathname === href || (href !== "/admin" && pathname.startsWith(href))
                    ? "bg-teal text-white"
                    : "text-navy",
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

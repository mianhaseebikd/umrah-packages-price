"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import { NAV_LINKS, SITE, UMRAH_MEGA_MENU } from "@/lib/constants";

function MegaMenuPanel({ onClose }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_16px_40px_rgba(20,45,78,0.14)]">
      <div className="grid gap-8 px-6 py-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 lg:px-8 lg:py-7">
        {UMRAH_MEGA_MENU.columns.map((column) => (
          <div key={column.title}>
            <p className="mb-3 text-[12px] font-bold tracking-[0.08em] text-teal uppercase">
              {column.title}
            </p>
            <ul className="space-y-2.5">
              {column.links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    onClick={onClose}
                    className={`block text-[14px] transition-colors hover:text-teal ${
                      item.bold
                        ? "font-semibold text-navy"
                        : "font-medium text-[#4a5568]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 border-t border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p className="max-w-xl text-[13px] leading-5 text-muted">
          {UMRAH_MEGA_MENU.footerNote}
        </p>
        <Link
          href={UMRAH_MEGA_MENU.footerCta.href}
          prefetch={false}
          onClick={onClose}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
        >
          {UMRAH_MEGA_MENU.footerCta.label}
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(null);
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const closeMenus = () => setOpenMenu(null);

  function openMenuNow(label) {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenMenu(label);
  }

  function scheduleCloseMenu() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setOpenMenu(null);
      closeTimer.current = null;
    }, 160);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white">
      <Container>
        <div className="relative flex h-[76px] items-center justify-between gap-4 lg:h-[88px]">
          <Link
            href="/"
            className="relative flex shrink-0 items-center"
            aria-label={`${SITE.name} home`}
          >
            <Image
              src="/images/logo.png"
              alt={SITE.name}
              width={220}
              height={82}
              priority
              quality={60}
              sizes="220px"
              className="h-12 w-auto object-contain sm:h-14 lg:h-[62px]"
            />
          </Link>

          <nav
            ref={navRef}
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => {
              const hasChildren = Boolean(link.children?.length);
              const isMega = Boolean(link.mega);
              const isActive = openMenu === link.label;

              if (!hasChildren && !isMega) {
                return (
                  <Link key={link.label} href={link.href} className="nav-link">
                    {link.label}
                  </Link>
                );
              }

              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => openMenuNow(link.label)}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <div
                    className={`nav-link inline-flex items-center gap-1 rounded-lg ${
                      isActive ? "bg-light-blue text-navy" : ""
                    }`}
                  >
                    <Link
                      href={link.href}
                      className="text-inherit hover:text-teal"
                      onClick={closeMenus}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-haspopup="true"
                      aria-label={`${link.label} menu`}
                      className="inline-flex items-center"
                      onClick={() =>
                        setOpenMenu((current) =>
                          current === link.label ? null : link.label,
                        )
                      }
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isActive ? "rotate-180" : ""
                        }`}
                        strokeWidth={2.2}
                      />
                    </button>
                  </div>

                  {isActive && isMega ? (
                    <div className="absolute top-full left-1/2 z-50 w-[min(860px,72vw)] -translate-x-[42%] pt-3">
                      <MegaMenuPanel onClose={closeMenus} />
                    </div>
                  ) : null}

                  {isActive && hasChildren ? (
                    <div className="absolute top-full left-0 z-50 min-w-[200px] pt-2">
                      <div className="rounded-xl border border-border bg-white py-2 shadow-[0_8px_24px_rgba(20,45,78,0.12)]">
                        {link.children.map((child) => (
                          <Link
                            key={child.href + child.label}
                            href={child.href}
                            prefetch={false}
                            className="block px-4 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-light-blue hover:text-teal"
                            onClick={closeMenus}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              href="/contact"
              className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
            >
              {SITE.ctaLabel}
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-border bg-white text-navy transition-colors hover:border-teal-hover hover:text-teal-hover lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {isOpen ? (
        <>
          <button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 top-[76px] z-30 bg-navy/30 backdrop-blur-[2px] lg:hidden"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed inset-x-0 top-[76px] z-40 max-h-[calc(100vh-76px)] overflow-y-auto border-b border-border bg-white lg:hidden">
            <Container className="py-5">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {NAV_LINKS.map((link) => {
                  const hasChildren = Boolean(link.children?.length);
                  const isMega = Boolean(link.mega);
                  const expanded = mobileOpen === link.label;

                  if (!hasChildren && !isMega) {
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="rounded-xl px-4 py-3 text-base font-medium text-text transition-colors hover:bg-light-blue hover:text-navy"
                      >
                        {link.label}
                      </Link>
                    );
                  }

                  return (
                    <div key={link.label} className="rounded-xl">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium text-text transition-colors hover:bg-light-blue hover:text-navy"
                        onClick={() =>
                          setMobileOpen((current) =>
                            current === link.label ? null : link.label,
                          )
                        }
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {expanded && isMega ? (
                        <div className="mb-3 space-y-5 px-2 pb-2">
                          {UMRAH_MEGA_MENU.columns.map((column) => (
                            <div key={column.title}>
                              <p className="mb-2 px-2 text-[11px] font-bold tracking-[0.08em] text-teal uppercase">
                                {column.title}
                              </p>
                              <div className="space-y-1">
                                {column.links.map((item) => (
                                  <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-light-blue hover:text-navy ${
                                      item.bold
                                        ? "font-semibold text-navy"
                                        : "font-medium text-muted"
                                    }`}
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                          <Link
                            href={UMRAH_MEGA_MENU.footerCta.href}
                            onClick={() => setIsOpen(false)}
                            className="mx-2 inline-flex h-10 w-[calc(100%-1rem)] items-center justify-center rounded-full bg-teal px-4 text-sm font-semibold text-white"
                          >
                            {UMRAH_MEGA_MENU.footerCta.label}
                          </Link>
                        </div>
                      ) : null}

                      {expanded && hasChildren ? (
                        <div className="mb-1 space-y-1 px-2 pb-2">
                          <Link
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-light-blue hover:text-teal"
                          >
                            {link.label} main page
                          </Link>
                          {link.children.map((child) => (
                            <Link
                              key={child.href + child.label}
                              href={child.href}
                              onClick={() => setIsOpen(false)}
                              className="block rounded-lg px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-light-blue hover:text-navy"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </nav>

              <div className="mt-5 border-t border-border pt-5">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-teal px-5 text-base font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
                >
                  {SITE.ctaLabel}
                </Link>
              </div>
            </Container>
          </div>
        </>
      ) : null}
    </header>
  );
}

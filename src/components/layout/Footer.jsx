import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Headphones,
  Link2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { SITE } from "@/lib/constants";

const QUICK_LINKS = [
  { label: "Umrah packages", href: "/umrah" },
  { label: "7 Days Umrah", href: "/7-days-umrah-package" },
  { label: "City packages", href: "/karachi-umrah-package" },
  { label: "5-Star packages", href: "/5-star-umrah-package" },
  { label: "Compare packages", href: "/compare" },
  { label: "Hotels", href: "/hotels" },
  { label: "Guides", href: "/guides" },
];

const SUPPORT_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

function SocialIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d={path} />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "#",
    path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.8 15.5v-7l6.2 3.5-6.2 3.5z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M6.94 6.5A2.44 2.44 0 1 1 6.94 1.6a2.44 2.44 0 0 1 0 4.9zM4.75 22V8.75h4.38V22H4.75zM13.1 8.75h4.2v1.8h.06c.58-1.1 2-2.26 4.12-2.26 4.4 0 5.22 2.9 5.22 6.67V22h-4.38v-6.55c0-1.56-.03-3.56-2.17-3.56-2.17 0-2.5 1.7-2.5 3.45V22H13.1V8.75z",
  },
];

function FooterHeading({ icon: Icon, children }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white">
      <Icon className="h-4 w-4 text-teal" strokeWidth={2.2} />
      {children}
    </p>
  );
}

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-teal"
    >
      <ChevronRight
        className="h-3.5 w-3.5 shrink-0 text-teal transition-transform group-hover:translate-x-0.5"
        strokeWidth={2.4}
      />
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative font-sans">
      {/* Wave top — white above blends into navy */}
      <div className="relative z-10 -mb-px bg-white leading-[0] text-navy">
        <svg
          viewBox="0 0 1440 72"
          className="block h-[48px] w-full sm:h-[64px]"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M0,48 C240,8 480,0 720,24 C960,48 1200,64 1440,28 L1440,72 L0,72 Z"
          />
        </svg>
      </div>

      <div className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full max-w-xl opacity-[0.18] sm:w-1/2">
          <Image
            src="/images/packages/makkah-1.jpg"
            alt=""
            fill
            className="object-cover object-center"
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-navy/40 via-navy/80 to-navy" />
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-[0.12] sm:h-28"
          aria-hidden
        >
          <svg viewBox="0 0 1200 120" className="h-full w-full" preserveAspectRatio="none">
            <path
              fill="currentColor"
              className="text-black"
              d="M0,120 V70 H40 V45 H55 V70 H80 V55 H100 V70 H140 V30 H160 V70 H190 V50 H210 V70 H250 V20 H270 V70 H310 V48 H330 V70 H380 V35 H400 V70 H450 V55 H470 V70 H520 V25 H545 V70 H590 V50 H610 V70 H660 V40 H680 V70 H740 V15 H765 V70 H820 V48 H840 V70 H900 V28 H925 V70 H980 V52 H1000 V70 H1050 V35 H1075 V70 H1120 V50 H1140 V70 H1180 V60 H1200 V120 Z"
            />
          </svg>
        </div>

        <Container className="relative z-10 py-12 sm:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div>
              <Link
                href="/"
                className="inline-flex items-center hover:opacity-90"
                aria-label={SITE.name}
              >
                <Image
                  src="/images/logo-white.png"
                  alt={SITE.name}
                  width={200}
                  height={72}
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
                Your trusted partner for Umrah journey. Travel with peace, pray
                with confidence.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map(({ label, href, path }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-teal hover:bg-teal hover:text-white"
                  >
                    <SocialIcon path={path} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <FooterHeading icon={Link2}>Quick Links</FooterHeading>
              <ul className="mt-4 space-y-3">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href + link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <FooterHeading icon={Headphones}>Support</FooterHeading>
              <ul className="mt-4 space-y-3">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.href + link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <FooterHeading icon={Phone}>Contact Us</FooterHeading>
              <div className="mt-4 space-y-3.5">
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 text-sm text-white/75 transition-colors hover:text-teal"
                >
                  <Phone className="h-4 w-4 shrink-0 text-teal" strokeWidth={2} />
                  {SITE.phone}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 text-sm text-white/75 transition-colors hover:text-teal"
                >
                  <Mail className="h-4 w-4 shrink-0 text-teal" strokeWidth={2} />
                  {SITE.email}
                </a>
                <p className="flex items-start gap-2.5 text-sm text-white/75">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2} />
                  Lahore, Pakistan
                </p>
                <Link
                  href="#umrah-inquiry"
                  className="mt-2 inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover hover:text-white"
                >
                  {SITE.ctaLabel}
                  <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
                </Link>
              </div>
            </div>
          </div>
        </Container>

        <div className="relative z-10 border-t border-teal/30">
          <Container className="flex flex-col items-center gap-3 py-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-xs text-white/55">
              © 2026 {SITE.name}. All Rights Reserved.
            </p>

            <p className="flex items-center gap-2 text-xs font-medium text-teal">
              <span className="hidden h-px w-8 bg-teal/50 sm:block" />
              May Allah Accept Our Umrah
              <span className="hidden h-px w-8 bg-teal/50 sm:block" />
            </p>

            <p className="text-xs text-white/55">
              Compare · Advise · Book smarter
            </p>
          </Container>
        </div>
      </div>
    </footer>
  );
}

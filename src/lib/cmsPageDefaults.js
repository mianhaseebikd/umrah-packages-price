import {
  ABOUT_BEFORE_CTA_HTML,
  ABOUT_CONTENT_HTML,
  ABOUT_FAQS,
  CONTACT_CONTENT_HTML,
  GUIDES_HOME_CONTENT_HTML,
  HOTELS_HOME_CONTENT_HTML,
  UMRAH_HOME_CONTENT_HTML,
} from "@/lib/pageContent";
import { CONTACT_FAQS, HOME_FAQS } from "@/lib/homeFaqs";
import {
  ABOUT_POST_INQUIRY_HTML,
  CONTACT_POST_INQUIRY_HTML,
  GUIDES_POST_INQUIRY_HTML,
  HOME_POST_INQUIRY_HTML,
  HOTELS_POST_INQUIRY_HTML,
  UMRAH_POST_INQUIRY_HTML,
} from "@/lib/postInquiryContent";
import { UMRAH_PAGE_FAQS } from "@/lib/umrahPage";

const SITE = "https://umrahpackageprice.pk";

export const CMS_PAGE_DEFS = [
  {
    slug: "home",
    title: "Home",
    pageUrl: `${SITE}/`,
    h1: "Find Umrah packages & get the best price for your journey",
    shortDescription:
      "Browse packages by month, duration and departure city — with clear hotel, flight and sharing details.",
    description1: "",
    description2: "",
    description3: HOME_POST_INQUIRY_HTML,
    faqs: HOME_FAQS,
    seo: {
      metaTitle: "Umrah Packages from Pakistan 2026–27 | Prices & Deals",
      metaKeywords:
        "umrah packages pakistan, umrah package price, umrah from lahore, umrah from karachi",
      metaDescription:
        "Compare Umrah packages from Pakistan by duration, hotel distance, room sharing and departure city.",
    },
  },
  {
    slug: "about",
    title: "About Us",
    pageUrl: `${SITE}/about`,
    h1: "Clearer Umrah planning for Pakistani pilgrims",
    shortDescription:
      "We organise packages, hotels and guides so you can compare comfort, distance and price before you enquire.",
    description1: ABOUT_CONTENT_HTML,
    description2: ABOUT_BEFORE_CTA_HTML,
    description3: ABOUT_POST_INQUIRY_HTML,
    faqs: ABOUT_FAQS,
    seo: {
      metaTitle: "About Us | UmrahPackagePrice.pk",
      metaKeywords: "about umrahpackageprice, umrah comparison pakistan",
      metaDescription:
        "Learn how UmrahPackagePrice.pk helps Pakistani pilgrims compare Umrah packages and hotels with clearer distance, pricing and inclusions.",
    },
  },
  {
    slug: "contact",
    title: "Contact Us",
    pageUrl: `${SITE}/contact`,
    h1: "Get a clear Umrah quotation",
    shortDescription:
      "Share your dates, city and passengers — we help you shortlist package and hotel options with written inclusions.",
    description1: CONTACT_CONTENT_HTML,
    description2: "",
    description3: CONTACT_POST_INQUIRY_HTML,
    faqs: CONTACT_FAQS,
    seo: {
      metaTitle: "Contact Us | UmrahPackagePrice.pk",
      metaKeywords: "contact umrah package, umrah quote pakistan",
      metaDescription:
        "Contact UmrahPackagePrice.pk for Umrah package and hotel quotations from Pakistan.",
    },
  },
  {
    slug: "umrah",
    title: "Umrah Packages",
    pageUrl: `${SITE}/umrah`,
    h1: "Compare Umrah Package Prices by Type, Duration & City",
    shortDescription:
      "Browse economy to 5-star Umrah packages, check typical trip length and starting prices, then request a date-specific quote with clear hotel, transport and airfare details.",
    description1: UMRAH_HOME_CONTENT_HTML,
    description2: "",
    description3: UMRAH_POST_INQUIRY_HTML,
    faqs: UMRAH_PAGE_FAQS,
    seo: {
      metaTitle:
        "Umrah Packages from Pakistan | Compare Types, Durations & Prices",
      metaKeywords:
        "umrah packages, economy umrah, family umrah, 5 star umrah pakistan",
      metaDescription:
        "Compare Umrah package prices from Pakistan by type, duration and city.",
    },
  },
  {
    slug: "hotels",
    title: "Umrah Hotels",
    pageUrl: `${SITE}/hotels`,
    h1: "Umrah hotels in Makkah and Madinah",
    shortDescription:
      "Shortlist stays by star category, distance and comfort before matching a package.",
    description1: HOTELS_HOME_CONTENT_HTML,
    description2: "",
    description3: HOTELS_POST_INQUIRY_HTML,
    faqs: [],
    seo: {
      metaTitle: "Umrah Hotels Makkah & Madinah | Compare Categories",
      metaKeywords: "umrah hotels, makkah hotels, madinah hotels",
      metaDescription:
        "Compare Umrah hotels in Makkah and Madinah by distance, star category and comfort.",
    },
  },
  {
    slug: "guides",
    title: "Umrah Guides",
    pageUrl: `${SITE}/guides`,
    h1: "Umrah guides for Pakistani pilgrims",
    shortDescription:
      "Practical articles on rituals, packing, costs and agency checks before you compare packages.",
    description1: GUIDES_HOME_CONTENT_HTML,
    description2: "",
    description3: GUIDES_POST_INQUIRY_HTML,
    faqs: [],
    seo: {
      metaTitle: "Umrah Guides | Rituals, Packing & Cost Tips",
      metaKeywords: "umrah guide, umrah tips pakistan, umrah rituals",
      metaDescription:
        "Read practical Umrah guides covering rituals, packing, costs and booking checks.",
    },
  },
  {
    slug: "terms",
    title: "Terms of Use",
    pageUrl: `${SITE}/terms`,
    h1: "Terms of Use",
    shortDescription:
      "Please read these terms before using UmrahPackagePrice.pk.",
    description1: "",
    description2: "",
    description3: "",
    faqs: [],
    seo: {
      metaTitle: "Terms of Use | UmrahPackagePrice.pk",
      metaKeywords: "terms of use",
      metaDescription: "Terms of use for UmrahPackagePrice.pk.",
    },
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    pageUrl: `${SITE}/privacy`,
    h1: "Privacy Policy",
    shortDescription:
      "How UmrahPackagePrice.pk handles enquiry and contact information.",
    description1: "",
    description2: "",
    description3: "",
    faqs: [],
    seo: {
      metaTitle: "Privacy Policy | UmrahPackagePrice.pk",
      metaKeywords: "privacy policy",
      metaDescription: "Privacy policy for UmrahPackagePrice.pk.",
    },
  },
];

export function emptyCmsPage(slug = "home") {
  const def = CMS_PAGE_DEFS.find((p) => p.slug === slug) || CMS_PAGE_DEFS[0];
  return {
    ...def,
    faqs: [...(def.faqs || [])],
    seo: { ...(def.seo || {}) },
    sections: {},
    isPublished: true,
  };
}

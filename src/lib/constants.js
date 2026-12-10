export const SITE = {
  name: "UmrahPackagePrice.pk",
  shortName: "Umrah Package Price",
  tagline: "Find clear Umrah package prices from Pakistan by month, duration and city.",
  phone: "+92 300 0000000",
  email: "hello@umrahpackageprice.pk",
  ctaLabel: "Book Umrah Now",
  contactNote: "Demo listing contact via UmrahPackagePrice.pk (confirm availability before booking).",
};

export const UMRAH_MEGA_MENU = {
  columns: [
    {
      title: "By Package Type",
      links: [
        { label: "Economy Packages", href: "/umrah/category/economy" },
        { label: "3-Star Packages", href: "/umrah/category/3-star" },
        { label: "4-Star Packages", href: "/umrah/category/4-star" },
        { label: "5-Star Packages", href: "/umrah/category/5-star" },
        { label: "Luxury Packages", href: "/umrah/category/luxury" },
        { label: "Family Packages", href: "/umrah/category/family" },
        { label: "Couple Packages", href: "/umrah/category/couple" },
        { label: "Group Packages", href: "/umrah/category/group" },
        { label: "Ramadan Umrah", href: "/umrah/category/ramadan" },
        { label: "Customized Package", href: "/umrah/category/customized" },
      ],
    },
    {
      title: "By Duration",
      links: [
        { label: "3 Days Umrah", href: "/umrah/duration/3-days" },
        { label: "7 Days Umrah", href: "/umrah/duration/7-days" },
        { label: "10 Days Umrah", href: "/umrah/duration/10-days" },
        { label: "14 Days Umrah", href: "/umrah/duration/14-days" },
        { label: "15 Days Umrah", href: "/umrah/duration/15-days" },
        { label: "21 Days Umrah", href: "/umrah/duration/21-days" },
        { label: "Compare All Packages", href: "/umrah", bold: true },
      ],
    },
    {
      title: "By Departure City",
      links: [
        { label: "Islamabad", href: "/umrah/city/islamabad" },
        { label: "Lahore", href: "/umrah/city/lahore" },
        { label: "Karachi", href: "/umrah/city/karachi" },
        { label: "Peshawar", href: "/umrah/city/peshawar" },
        { label: "Multan", href: "/umrah/city/multan" },
        { label: "Faisalabad", href: "/umrah/city/faisalabad" },
      ],
    },
  ],
  footerNote:
    "Compare hotel level, room sharing, duration and package price before requesting a date-specific airfare quote.",
  footerCta: {
    label: "Compare All Umrah Packages",
    href: "/umrah",
  },
};

export const NAV_LINKS = [
  {
    label: "Umrah",
    href: "/umrah",
    mega: true,
  },
  {
    label: "Hotels",
    href: "/hotels",
    children: [
      { label: "All Hotels", href: "/hotels" },
      { label: "3 Star Hotels", href: "/hotels/category/3-star" },
      { label: "4 Star Hotels", href: "/hotels/category/4-star" },
      { label: "5 Star Hotels", href: "/hotels/category/5-star" },
      { label: "Luxury Hotels", href: "/hotels/category/luxury" },
      { label: "Conrad Makkah", href: "/hotels/conrad-makkah" },
      { label: "Swissotel Makkah", href: "/hotels/swissotel-makkah" },
      { label: "Hilton Suites Makkah", href: "/hotels/hilton-suites-makkah" },
      { label: "Shaza Al Madinah", href: "/hotels/shaza-al-madinah" },
      { label: "Anwar Al Madinah", href: "/hotels/anwar-al-madinah" },
    ],
  },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const DEPARTURE_CITIES = [
  { label: "Karachi", value: "Karachi" },
  { label: "Lahore", value: "Lahore" },
  { label: "Islamabad", value: "Islamabad" },
  { label: "Multan", value: "Multan" },
  { label: "Peshawar", value: "Peshawar" },
  { label: "Faisalabad", value: "Faisalabad" },
];

export const PACKAGE_TYPES = [
  { label: "Economy", value: "Economy" },
  { label: "Standard", value: "Standard" },
  { label: "Premium", value: "Premium" },
  { label: "Luxury", value: "Luxury" },
];

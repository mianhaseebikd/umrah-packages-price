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
        { label: "Economy Packages", href: "/economy-umrah-package" },
        { label: "3-Star Packages", href: "/3-star-umrah-package" },
        { label: "4-Star Packages", href: "/4-star-umrah-package" },
        { label: "5-Star Packages", href: "/5-star-umrah-package" },
        { label: "Luxury Packages", href: "/luxury-umrah-package" },
        { label: "Family Packages", href: "/family-umrah-package" },
        { label: "Couple Packages", href: "/couple-umrah-package" },
        { label: "Group Packages", href: "/group-umrah-package" },
        { label: "Ramadan Umrah", href: "/ramadan-umrah-package" },
        { label: "Customized Package", href: "/customized-umrah-package" },
      ],
    },
    {
      title: "By Duration",
      links: [
        { label: "3 Days Umrah", href: "/3-days-umrah-package" },
        { label: "7 Days Umrah", href: "/7-days-umrah-package" },
        { label: "10 Days Umrah", href: "/10-days-umrah-package" },
        { label: "14 Days Umrah", href: "/14-days-umrah-package" },
        { label: "15 Days Umrah", href: "/15-days-umrah-package" },
        { label: "21 Days Umrah", href: "/21-days-umrah-package" },
        { label: "Compare All Packages", href: "/umrah", bold: true },
      ],
    },
    {
      title: "By Departure City",
      links: [
        { label: "Islamabad", href: "/islamabad-umrah-package" },
        { label: "Lahore", href: "/lahore-umrah-package" },
        { label: "Karachi", href: "/karachi-umrah-package" },
        { label: "Peshawar", href: "/peshawar-umrah-package" },
        { label: "Multan", href: "/multan-umrah-package" },
        { label: "Faisalabad", href: "/faisalabad-umrah-package" },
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
      { label: "3 Star Hotels", href: "/3-star-umrah-hotels" },
      { label: "4 Star Hotels", href: "/4-star-umrah-hotels" },
      { label: "5 Star Hotels", href: "/5-star-umrah-hotels" },
      { label: "Luxury Hotels", href: "/luxury-umrah-hotels" },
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
  { label: "5 Star", value: "5-Star" },
  { label: "Ramadan", value: "Ramadan" },
  { label: "December", value: "December" },
];

export const INQUIRY_DURATIONS = [
  { label: "3 Days", value: "3 Days" },
  { label: "7 Days", value: "7 Days" },
  { label: "10 Days", value: "10 Days" },
  { label: "14 Days", value: "14 Days" },
  { label: "15 Days", value: "15 Days" },
  { label: "21 Days", value: "21 Days" },
];

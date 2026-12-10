function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Closing editor-style content shown after the inquiry form.
 * Always includes 2 headings, 2–3 paragraphs and one blockquote note.
 */
export function buildPostInquiryHtml({
  topic = "Umrah packages from Pakistan",
  focus = "hotel distance, duration and departure city",
  nextStep = "share your travel month, city and passenger count in the form above",
  linkHtml = `<a href="/umrah">Umrah packages</a> and <a href="/hotels">Umrah hotels</a>`,
} = {}) {
  const safeTopic = escapeHtml(topic);
  const safeFocus = escapeHtml(focus);
  const safeNext = escapeHtml(nextStep);

  return `
<p>After shortlisting ${safeTopic}, take one calm step before you pay: confirm the details that affect daily worship and family comfort. Most confusion comes from unclear hotel names, night splits or airfare notes — not from the rituals themselves. A short written quotation keeps ${safeFocus} transparent for your exact dates.</p>
<h2>What to confirm before you book</h2>
<p>Ask for Makkah and Madinah hotel names, walking distance or shuttle plan, room sharing for every passenger, transport type, visa handling and whether return flights are included for your city. If elders are travelling, prioritise shorter walks even when the package costs a little more. Compare two or three options side by side using ${linkHtml}, then lock only the quote that lists every inclusion clearly.</p>
<h2>How UmrahPackagePrice.pk helps next</h2>
<p>Use the enquiry form above and ${safeNext}. We help you shortlist practical options so worship stays the focus. Peak periods such as Ramadan and December school holidays need earlier booking for nearer hotels, while flexible dates can open better value stays with reliable transport.</p>
<blockquote><p>Book with written hotel names and inclusions — not marketing labels alone. Clear planning protects both your budget and your worship time.</p></blockquote>
`;
}

export const HOME_POST_INQUIRY_HTML = buildPostInquiryHtml({
  topic: "Umrah packages on the home page",
  focus: "month, duration, city and hotel comfort",
  nextStep:
    "tell us your preferred month, departure city and how many passengers are travelling",
  linkHtml: `<a href="/umrah">all Umrah packages</a> or <a href="/7-days-umrah-package">7 Days Umrah</a>`,
});

export const UMRAH_POST_INQUIRY_HTML = buildPostInquiryHtml({
  topic: "Umrah package styles, durations and cities",
  focus: "package type, trip length and hotel distance",
  nextStep: "mention the package style you liked and your travel month",
  linkHtml: `<a href="/family-umrah-package">Family packages</a>, <a href="/5-star-umrah-package">5 Star packages</a> and <a href="/hotels">hotel shortlists</a>`,
});

export const HOTELS_POST_INQUIRY_HTML = buildPostInquiryHtml({
  topic: "Umrah hotels in Makkah and Madinah",
  focus: "walking distance, room sharing and star category",
  nextStep: "name your preferred hotel or star level with travel dates",
  linkHtml: `<a href="/3-star-umrah-hotels">3 Star hotels</a>, <a href="/5-star-umrah-hotels">5 Star hotels</a> and <a href="/umrah">matching packages</a>`,
});

export const CONTACT_POST_INQUIRY_HTML = buildPostInquiryHtml({
  topic: "your Umrah enquiry",
  focus: "dates, city, passengers and hotel preference",
  nextStep: "include any special needs for elders or children in your message",
  linkHtml: `<a href="/umrah">package categories</a> and <a href="/guides">Umrah guides</a>`,
});

export const ABOUT_POST_INQUIRY_HTML = buildPostInquiryHtml({
  topic: "a clearer Umrah plan with UmrahPackagePrice.pk",
  focus: "transparent package and hotel comparisons",
  nextStep: "ask for a written quote after browsing packages or hotels",
  linkHtml: `<a href="/umrah">Umrah packages</a> and <a href="/about">our approach</a>`,
});

export const GUIDES_POST_INQUIRY_HTML = buildPostInquiryHtml({
  topic: "Umrah preparation guides",
  focus: "rituals, packing, costs and agency checks",
  nextStep: "share your month and city after reading the guides that match your trip",
  linkHtml: `<a href="/guides">all guides</a> and <a href="/umrah">package shortlists</a>`,
});

export function categoryPostInquiryHtml(category) {
  const title = category?.title || category?.heroTitle || "this Umrah page";
  const type = category?.type || "category";
  const focusByType = {
    duration: "trip length, night split and flight timing",
    city: "departure city airfare, hotels and room sharing",
    month: "seasonal hotel availability and travel-month pricing",
    star: "hotel category, walking distance and comfort level",
    category: "package style, hotel distance and inclusions",
    "hotel-category": "hotel band, distance and package fit",
  };

  return buildPostInquiryHtml({
    topic: title,
    focus: focusByType[type] || focusByType.category,
    nextStep: `mention “${title}” with your month and passenger count`,
    linkHtml: `<a href="/umrah">Umrah packages</a>, <a href="/hotels">Umrah hotels</a> and <a href="/contact">contact support</a>`,
  });
}

export function packagePostInquiryHtml(detail) {
  const title = detail?.title || "this Umrah package";
  const city = detail?.departureCity || "Pakistan";
  const days = detail?.days || detail?.duration || "your";

  return buildPostInquiryHtml({
    topic: title,
    focus: `${days}-day planning, hotels from ${city} and clear airfare notes`,
    nextStep: `request a quote for “${title}” with your exact travel month`,
    linkHtml: `<a href="/umrah">similar packages</a> and <a href="/hotels">hotel alternatives</a>`,
  });
}

export function hotelPostInquiryHtml(hotel) {
  const name = hotel?.name || hotel?.heroTitle || "this Umrah hotel";
  const city = hotel?.city || "Makkah or Madinah";

  return buildPostInquiryHtml({
    topic: name,
    focus: `location in ${city}, room type and package fit`,
    nextStep: `ask for a package quote with “${name}” preferred`,
    linkHtml: `<a href="/hotels">more hotels</a> and <a href="/umrah">Umrah packages</a>`,
  });
}

export function guidePostInquiryHtml(guide) {
  const title = guide?.title || "this Umrah guide";
  return buildPostInquiryHtml({
    topic: title,
    focus: "practical preparation before you compare package prices",
    nextStep: "enquire with your dates after applying the tips from this guide",
    linkHtml: `<a href="/guides">related guides</a> and <a href="/umrah">package pages</a>`,
  });
}

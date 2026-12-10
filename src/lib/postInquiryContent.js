function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrap({ intro, heading, body, note }) {
  return `
<p>${intro}</p>
<h2>${heading}</h2>
<p>${body}</p>
<blockquote><p>${note}</p></blockquote>
`;
}

export const HOME_POST_INQUIRY_HTML = wrap({
  intro:
    "Once you have a shortlist from the home page, lock the basics that change price and comfort: travel month, departure city, trip length and hotel walking distance.",
  heading: "Ready for a home-page shortlist quote?",
  body: `Share month, city and passengers in the form above. You can also jump to <a href="/7-days-umrah-package">7 Days Umrah</a> or <a href="/umrah">all package styles</a> before you enquire.`,
  note: "A clear home shortlist saves time — quote only the options your family can actually travel on.",
});

export const UMRAH_POST_INQUIRY_HTML = wrap({
  intro:
    "This Umrah packages hub is for comparing styles, durations and cities side by side. Pick one direction first so your enquiry stays focused.",
  heading: "Which package style should we quote?",
  body: `Tell us economy, family, couple, 5-star or a duration you liked. Browse <a href="/family-umrah-package">family</a>, <a href="/5-star-umrah-package">5-star</a> or <a href="/hotels">hotels</a> if you still need a closer match.`,
  note: "Style labels are a filter — hotel names and night split still need to be written on the quote.",
});

export const HOTELS_POST_INQUIRY_HTML = wrap({
  intro:
    "Hotel shortlists work best when you already know city priority (Makkah vs Madinah) and how far your group can walk after prayer.",
  heading: "Ask for a hotel-matched package",
  body: `Name a star band or property in the form. Compare <a href="/3-star-umrah-hotels">3-star</a>, <a href="/5-star-umrah-hotels">5-star</a> or return to <a href="/umrah">packages</a> once distance is decided.`,
  note: "Distance and room type decide comfort more than the star badge alone.",
});

export const CONTACT_POST_INQUIRY_HTML = wrap({
  intro:
    "A useful contact message includes month, departure city, passenger count and any elder or room preference — that is enough for a written reply.",
  heading: "What happens after you message us?",
  body: `We shortlist practical options around your dates. If you want context first, skim <a href="/umrah">packages</a> or <a href="/guides">guides</a>, then send the form above.`,
  note: "Write the details once — incomplete messages delay clear hotel and airfare notes.",
});

export const ABOUT_POST_INQUIRY_HTML = wrap({
  intro:
    "UmrahPackagePrice.pk exists to make package and hotel comparisons calmer for Pakistani pilgrims before any deposit.",
  heading: "Use our approach on your next quote",
  body: `Browse <a href="/umrah">packages</a> or <a href="/hotels">hotels</a>, then enquire with month, city and passengers so inclusions stay written and specific.`,
  note: "Transparent planning protects worship time more than marketing labels.",
});

export const GUIDES_POST_INQUIRY_HTML = wrap({
  intro:
    "Guides prepare the “why”. Packages and hotels handle the “what”. Read one article that matches your stage, then enquire with real dates.",
  heading: "From reading to a practical quote",
  body: `After a guide, open <a href="/umrah">Umrah packages</a> or <a href="/hotels">hotels</a>, then use the form above with your month and city.`,
  note: "Preparation reduces confusion — a written quote still confirms hotels and flights.",
});

export function categoryPostInquiryHtml(category) {
  const title = escapeHtml(
    category?.title || category?.heroTitle || "this Umrah page",
  );
  const type = category?.type || "category";

  const byType = {
    duration: wrap({
      intro: `For <strong>${title}</strong>, trip length and flight timing matter as much as hotel distance. Keep leave days realistic before you pay.`,
      heading: "Confirm this duration on your quote",
      body: `Mention this day plan in the form with month and passengers. Compare nearby lengths on <a href="/umrah">Umrah packages</a> if leave is flexible.`,
      note: "Shorter trips need tighter flight buffers — write nights and hotel names clearly.",
    }),
    city: wrap({
      intro: `Departures on <strong>${title}</strong> mainly change airfare and airport timing. Hotel comfort still decides daily energy.`,
      heading: "City departure checklist",
      body: `Ask for return flights from your city plus hotel names. Also review <a href="/hotels">Umrah hotels</a> and <a href="/umrah">package styles</a> before locking dates.`,
      note: "City choice affects tickets first — distance still affects elders most.",
    }),
    month: wrap({
      intro: `<strong>${title}</strong> pricing moves with season, school holidays and hotel demand. Earlier booking protects nearer stays.`,
      heading: "Month-specific booking tip",
      body: `Send this travel month with city and passengers. Peak months fill fast — shortlist via <a href="/umrah">packages</a> then enquire above.`,
      note: "Month is a timing filter; hotel names still belong on the written quote.",
    }),
    star: wrap({
      intro: `<strong>${title}</strong> changes comfort and walking effort — not Umrah validity. Always verify exact hotel names.`,
      heading: "Star band vs real hotel",
      body: `Request this hotel level with your dates. Cross-check stays on <a href="/hotels">hotel pages</a> and matching <a href="/umrah">packages</a>.`,
      note: "Star labels vary by operator — distance on the voucher is what matters.",
    }),
    "hotel-category": wrap({
      intro: `This <strong>${title}</strong> list helps you shortlist stays before choosing a full package from Pakistan.`,
      heading: "Match hotels to a package quote",
      body: `Name this hotel band in the enquiry. Then align it with <a href="/umrah">Umrah packages</a> for flights and visa notes.`,
      note: "Pick distance first, then star — not the other way around.",
    }),
    category: wrap({
      intro: `<strong>${title}</strong> is a package style filter. Room sharing, hotel distance and airfare still need a written check.`,
      heading: "Lock this style the right way",
      body: `Mention this style with month, city and passengers. Compare related pages on <a href="/umrah">Umrah packages</a> or <a href="/hotels">hotels</a> if needed.`,
      note: "Style helps shortlisting — inclusions decide the final booking.",
    }),
  };

  return byType[type] || byType.category;
}

export function packagePostInquiryHtml(detail) {
  const title = escapeHtml(detail?.title || "this Umrah package");
  const city = escapeHtml(detail?.departureCity || "Pakistan");
  const days = escapeHtml(detail?.days || detail?.duration || "");

  return wrap({
    intro: `<strong>${title}</strong> is a ${days ? `${days}-day ` : ""}plan from <strong>${city}</strong>. Before paying, match hotel names, night split and airfare notes to your exact month.`,
    heading: "Request this package in writing",
    body: `Use the form above and name this package. Compare similar options on <a href="/umrah">Umrah packages</a> or tweak hotels via <a href="/hotels">hotel pages</a>.`,
    note: "One written quote with hotel names beats three vague screenshots.",
  });
}

export function hotelPostInquiryHtml(hotel) {
  const name = escapeHtml(hotel?.name || hotel?.heroTitle || "this Umrah hotel");
  const city = escapeHtml(hotel?.city || "Makkah or Madinah");

  return wrap({
    intro: `<strong>${name}</strong> in <strong>${city}</strong> should be quoted with room type, dates and the matching Makkah–Madinah package plan.`,
    heading: "Prefer this hotel on your package",
    body: `Ask for a quote with this hotel preference. Browse <a href="/hotels">more hotels</a> or return to <a href="/umrah">packages</a> once distance feels right.`,
    note: "Hotel preference is useful only when the voucher names the same property.",
  });
}

export function guidePostInquiryHtml(guide) {
  const title = escapeHtml(guide?.title || "this Umrah guide");

  return wrap({
    intro: `After reading <strong>${title}</strong>, turn the tips into dates, city and passenger details so your next quote stays practical.`,
    heading: "Apply this guide to a real enquiry",
    body: `Use the form above with your month and city. Continue with <a href="/guides">related guides</a> or move to <a href="/umrah">package pages</a> when you are ready to compare prices.`,
    note: "Guides teach preparation — hotel names and flights still need a written quotation.",
  });
}

export const COMPARE_POST_INQUIRY_HTML = wrap({
  intro:
    "After comparing packages side by side, keep only the options that match your leave days, walking comfort and room sharing needs.",
  heading: "What to send after you compare",
  body: `Use the enquiry form above with your month, city and passengers. Mention the package titles you shortlisted, or browse <a href="/umrah">Umrah packages</a> and <a href="/hotels">hotels</a> if you still need one more option.`,
  note: "A written quote with hotel names beats comparing screenshots alone.",
});

export function searchPostInquiryHtml({ city, month, packageType } = {}) {
  const safeCity = escapeHtml(city || "Pakistan");
  const safeMonth = escapeHtml(month || "");
  const safeType = escapeHtml(packageType || "");
  const focus = [
    city && `departures from ${safeCity}`,
    month && `${safeMonth} timing`,
    packageType && `${safeType} package style`,
  ]
    .filter(Boolean)
    .join(", ");

  return wrap({
    intro: `Your search shortlist for <strong>${safeCity}</strong>${
      month ? ` in <strong>${safeMonth}</strong>` : ""
    }${packageType ? ` (${safeType})` : ""} is ready to turn into a written quote.`,
    heading: "Send this search for a clear quotation",
    body: `Use the form above with the same city, month and travelers. Compare more options on <a href="/umrah">Umrah packages</a> or refine hotels via <a href="/hotels">hotel pages</a>.`,
    note: focus
      ? `Keep ${focus} on the quote with exact hotel names.`
      : "Confirm hotel names, nights and airfare before any deposit.",
  });
}

/**
 * FAQ paste format (admin):
 * Question on one line
 * Answer on next line(s)
 * Blank line between each FAQ
 */
export function parseFaqText(text) {
  const raw = String(text || "").replace(/\r\n/g, "\n").trim();
  if (!raw) return [];

  return raw
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      if (!lines.length) return null;
      const q = lines[0];
      const a = lines.slice(1).join(" ").trim() || "";
      if (!q) return null;
      return { q, a };
    })
    .filter(Boolean);
}

export function serializeFaqs(faqs) {
  return (faqs || [])
    .map((item) => {
      const q = String(item?.q || "").trim();
      const a = String(item?.a || "").trim();
      if (!q) return "";
      return a ? `${q}\n${a}` : q;
    })
    .filter(Boolean)
    .join("\n\n");
}

import fs from "fs";

const path = "src/lib/umrahCategories.js";
let s = fs.readFileSync(path, "utf8");

function once(label, re, insert) {
  if (!re.test(s)) {
    console.error("MISS", label);
    process.exitCode = 1;
    return;
  }
  s = s.replace(re, (m) => m + insert);
  console.log("OK", label);
}

once(
  "duration",
  /(export const DURATION_CATEGORIES = DURATION_PACKAGES\.map\(\(item\) => \{[\s\S]*?return \{\s*type: "duration",\s*slug: item\.id,)/,
  "\n    seoSlug: `${item.days}-days-umrah-package`,\n    href: `/${item.days}-days-umrah-package`,",
);

once(
  "city",
  /(export const CITY_CATEGORIES = CITY_PACKAGES\.map\(\(item\) => \{[\s\S]*?return \{\s*type: "city",\s*slug: item\.id,)/,
  "\n    seoSlug: `${item.id}-umrah-package`,\n    href: `/${item.id}-umrah-package`,",
);

once(
  "month",
  /(export const MONTH_CATEGORIES = CALENDAR_MONTHS\.map\(\(item\) => \{[\s\S]*?return \{\s*type: "month",\s*slug,)/,
  "\n    seoSlug: `${slug}-umrah-package`,\n    href: `/${slug}-umrah-package`,",
);

once(
  "star",
  /(return \{\s*type: "star",\s*\.\.\.item,)/,
  "\n    seoSlug: `${item.slug}-umrah-package`,\n    href: `/${item.slug}-umrah-package`,",
);

once(
  "style",
  /(function buildStyleCategory\(meta\) \{[\s\S]*?return \{\s*type: "category",\s*\.\.\.meta,)/,
  "\n    seoSlug: `${meta.slug}-umrah-package`,\n    href: `/${meta.slug}-umrah-package`,",
);

fs.writeFileSync(path, s);
console.log("done");

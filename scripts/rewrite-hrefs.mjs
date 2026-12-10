import fs from "fs";
import path from "path";

const root = process.cwd();
const targets = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(js|jsx|mjs|ts|tsx|md)$/.test(entry.name)) targets.push(full);
  }
}

walk(path.join(root, "src"));

const replacements = [
  [/\/umrah\/category\/([a-z0-9-]+)/g, "/$1-umrah-package"],
  [/\/umrah\/star\/([a-z0-9-]+)/g, "/$1-umrah-package"],
  [
    /\/umrah\/duration\/(\d+)-days/g,
    "/$1-days-umrah-package",
  ],
  [/\/umrah\/city\/([a-z0-9-]+)/g, "/$1-umrah-package"],
  [/\/umrah\/month\/([a-z0-9-]+)/g, "/$1-umrah-package"],
  [/\/hotels\/category\/([a-z0-9-]+)/g, "/$1-umrah-hotels"],
];

let changed = 0;
for (const file of targets) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;
  for (const [re, to] of replacements) {
    s = s.replace(re, to);
  }
  if (s !== before) {
    fs.writeFileSync(file, s);
    changed += 1;
    console.log("updated", path.relative(root, file));
  }
}
console.log("files changed:", changed);

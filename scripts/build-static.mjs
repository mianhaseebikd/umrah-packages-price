import { existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from "fs";
import { join } from "path";
import { spawnSync } from "child_process";

const root = process.cwd();
const stash = join(root, ".ftp-stash");
const moves = [
  ["src/middleware.js", "middleware.js"],
  ["src/app/api", "api"],
  ["src/app/admin", "admin"],
  // Legacy redirect routes — Apache .htaccess handles these on FTP hosting.
  ["src/app/(site)/umrah/category", "umrah-category"],
  ["src/app/(site)/umrah/duration", "umrah-duration"],
  ["src/app/(site)/umrah/city", "umrah-city"],
  ["src/app/(site)/umrah/month", "umrah-month"],
  ["src/app/(site)/umrah/star", "umrah-star"],
  ["src/app/(site)/hotels/category", "hotels-category"],
];

function stashAway() {
  if (existsSync(stash)) rmSync(stash, { recursive: true, force: true });
  mkdirSync(stash, { recursive: true });
  for (const [from, name] of moves) {
    const src = join(root, from);
    if (existsSync(src)) renameSync(src, join(stash, name));
  }
}

function restore() {
  if (!existsSync(stash)) return;
  for (const [from, name] of moves) {
    const stashed = join(stash, name);
    if (existsSync(stashed)) {
      const dest = join(root, from);
      if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
      renameSync(stashed, dest);
    }
  }
  rmSync(stash, { recursive: true, force: true });
}

const htaccess = `Options -Indexes
RewriteEngine On

# Force HTTPS when available
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Legacy SEO redirects
RewriteRule ^umrah/category/([a-z0-9-]+)/?$ /$1-umrah-package/ [L,R=301]
RewriteRule ^umrah/star/([a-z0-9-]+)/?$ /$1-umrah-package/ [L,R=301]
RewriteRule ^umrah/duration/([0-9]+)-days/?$ /$1-days-umrah-package/ [L,R=301]
RewriteRule ^umrah/city/([a-z0-9-]+)/?$ /$1-umrah-package/ [L,R=301]
RewriteRule ^umrah/month/([a-z0-9-]+)/?$ /$1-umrah-package/ [L,R=301]
RewriteRule ^hotels/category/([a-z0-9-]+)/?$ /$1-umrah-hotels/ [L,R=301]

# Serve exported Next folders
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.*)$ /$1/index.html [L]
`;

let failed = false;
try {
  stashAway();
  process.env.STATIC_EXPORT = "1";
  const result = spawnSync("npm", ["run", "build"], {
    cwd: root,
    stdio: "inherit",
    shell: true,
    env: { ...process.env, STATIC_EXPORT: "1" },
  });
  if (result.status !== 0) {
    failed = true;
    throw new Error("Static build failed");
  }

  const outDir = join(root, "out");
  if (!existsSync(outDir)) throw new Error("Missing out/ directory after build");
  writeFileSync(join(outDir, ".htaccess"), htaccess);
  console.log("Static export ready in out/ (with .htaccess)");
} catch (error) {
  console.error(error.message || error);
  failed = true;
} finally {
  restore();
}

process.exit(failed ? 1 : 0);

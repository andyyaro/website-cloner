// Downloads all binary assets for the Deformo clone from framerusercontent.
// Original-resolution URLs (no query string) are used.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const BASE = "https://framerusercontent.com/images/";

const assets = [
  // Services accordion images (order = accordion order)
  ["Nmh5KdHq8WhuJcZw4cw5E4M8Lw.jpg", "public/images/services/website-design.jpg"],
  ["S9LMaLZo0MZhYz6BYOYlfFShnQ.jpg", "public/images/services/product-design.jpg"],
  ["ydy1rglOZMt1qZ5wNPWqxjUoT8U.jpg", "public/images/services/development.jpg"],
  ["m930MgmUvSQuxBq31IPPBwXCc.jpg", "public/images/services/branding.jpg"],
  // Project banners
  ["VbZoFfyXdBYgx7vAiRcoPYyq59U.jpg", "public/images/projects/colorado.jpg"],
  ["thkGtPGOsQTJcfA7oo0IuhDdddE.jpg", "public/images/projects/kinetic.jpg"],
  ["6ZBtBjULSTuKxctDAeVwFn1mjU.jpg", "public/images/projects/growthview.jpg"],
  // Blog thumbnails
  ["7uToyPQFPyAiTT7Gtl9o1r0rZF0.jpg", "public/images/blog/visual-hierarchy.jpg"],
  ["tdCvL1bMUTdc0IDRzqxVt90RX6I.jpg", "public/images/blog/accessibility.jpg"],
  // Favicon
  ["IQdK6YlzBgBYwOJONQfyUzy33Aw.svg", "public/seo/favicon.svg"],
];

async function download([name, dest]) {
  const url = name.startsWith("http") ? name : BASE + name;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, buf);
  console.log(`✓ ${dest} (${(buf.length / 1024).toFixed(0)} KB)`);
}

// Batched parallel downloads, 4 at a time
for (let i = 0; i < assets.length; i += 4) {
  await Promise.all(
    assets.slice(i, i + 4).map((a) =>
      download(a).catch((e) => console.error(`✗ ${a[1]}: ${e.message}`))
    )
  );
}
console.log("Done.");

/**
 * Downloads curated Unsplash images by photo ID (no API key required).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const PRODUCT_PHOTOS = {
  "portable-solar-bank": ["photo-1593642532973-d31b5527d2f3", "photo-1623129015096-8c0c0b0c0c0c"],
  "smart-led-strip-kit": ["photo-1558002038-1055907df827", "photo-1565814329452-e1efa11c5b89"],
  "cast-iron-skillet-set": ["photo-1556911220-bff31c812bea", "photo-1556909114-f6e7ad7d5046"],
  "air-fryer": ["photo-1585515320310-259814833e95", "photo-1556911220-e15b29be8c8f"],
  "bamboo-cutting-board-set": ["photo-1590794056226-79ef3a8147e1", "photo-1600566753086-5fbf44c3c8f0"],
  "bath-towel-set": ["photo-1631889992164-882aae16d807", "photo-1584622650111-993a426fbf0a"],
  "linen-shower-curtain": ["photo-1620626011764-996317b8d101", "photo-1600566753190-17fedebaa088"],
  "magnetic-geography-globe": ["photo-1526778548025-fa2f459cd5c1", "photo-1451187580459-43490279c0fa"],
  "coding-adventure-board": ["photo-1587654780291-39c9404d746b", "photo-1515488042361-ee00e5178171"],
  "dog-bed": ["photo-1583511655852-d21ac8a622af", "photo-1548199973-03cce0cfb87f"],
  "trail-dog-harness": ["photo-1601758228041-f3b2795255f1", "photo-1450778869180-41d0601e046e"],
  "mineral-spf-moisturizer": ["photo-1556228720-195a672e8a03", "photo-1570172619644-df0cb7bf0a08"],
  "clay-face-mask-trio": ["photo-1596462502278-27bfdc403348", "photo-1612817288484-6f916006177a"],
  "packable-daypack": ["photo-1553062407-98eeb64c6a62", "photo-1500530855697-b586d89ba3ee"],
  "insulated-steel-bottle": ["photo-1602143407151-7111542de6e8", "photo-1523362628745-0c100150b504"],
  "yoga-mat": ["photo-1601925260368-ae2f83cf8b7f", "photo-1544367567-0f2fcb009e0b"],
  "compact-camping-lantern": ["photo-1504280390367-361c6d9f38f4", "photo-1478131143081-80f7f84ca84d"],
  "walnut-desk-organizer": ["photo-1593062096039-9a26b09da705", "photo-1486312338219-ce68d2c6f44d"],
  "noise-focus-timer": ["photo-1506784983877-45594efa4cbe", "photo-1434056886845-dac89ffe9b56"],
  "canvas-weekender-tote": ["photo-1590874103328-eac38a67478e", "photo-1548036328-c9fa89d128fa"],
  "merino-travel-socks": ["photo-1586350977771-b3b0abd50c40", "photo-1514989940723-8c814c071ebb"],
  "baby-monitor": ["photo-1515488042361-ee00e5178171", "photo-1503454535920-2a2bab2645a2"],
  "collapsible-silicone-bibs": ["photo-1519689373023-dd07c7988603", "photo-1566576912321-d58ddd7a6088"],
  "wooden-puzzle-map": ["photo-1606092195730-5d7b9af1efc5", "photo-1611224923853-80b023f02d71"],
  "strategy-card-game": ["photo-1606503153255-59d5e7e87e1c", "photo-1632501641765-e568d28b0015"],
  "weighted-sleep-mask": ["photo-1541781774459-bb2af2f05b55", "photo-1515894203077-9cd36032142f"],
  "tea-infuser-bottle": ["photo-1576092768241-dec231879fc3", "photo-1556679343-c7306c1976bc"],
};

// Fix known-bad IDs with verified ones
PRODUCT_PHOTOS["portable-solar-bank"] = [
  "photo-1593642532973-d31b5527d2f3",
  "photo-1609091839311-b65b4c5d0b0a",
];

const HOMEPAGE = {
  "banners/promo-2.jpg": "photo-1551632811-561732d1e306",
};

function url(photoId, w, h) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

async function download(u, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const res = await fetch(u, {
    headers: { "User-Agent": "CardenasVenturesLLC/1.0 (image-setup)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error(`Too small (${buf.length})`);
  fs.writeFileSync(dest, buf);
  console.log("✓", path.relative(ROOT, dest), `${Math.round(buf.length / 1024)}KB`);
}

async function main() {
  const productSrc = fs.readFileSync(path.join(ROOT, "data", "products.ts"), "utf8");
  const slugs = [...productSrc.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
  console.log(`Found ${slugs.length} product slugs`);

  for (const slug of slugs) {
    const ids = PRODUCT_PHOTOS[slug];
    if (!ids) {
      console.warn("No curated photos for", slug);
      continue;
    }
    for (let i = 0; i < 2; i++) {
      const dest = path.join(PUBLIC, "products", `${slug}-${i + 1}.jpg`);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) {
        console.log("skip", path.relative(ROOT, dest));
        continue;
      }
      const id = ids[i] || ids[0];
      try {
        await download(url(id, 1000, 1250), dest);
      } catch (e) {
        console.warn("fail", slug, i + 1, e.message);
      }
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  for (const [rel, id] of Object.entries(HOMEPAGE)) {
    const dest = path.join(PUBLIC, rel);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) continue;
    try {
      await download(url(id, 1600, 1000), dest);
    } catch (e) {
      console.warn("fail", rel, e.message);
    }
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

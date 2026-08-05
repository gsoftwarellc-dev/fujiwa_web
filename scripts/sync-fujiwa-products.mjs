import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const target = resolve(process.cwd(), "src/data/fujiwa-products.ts");
const fallbackNotice = (message) => {
  console.warn(`[sync-fujiwa-products] ${message}`);
};

const API = "https://www.fujiwatiles.com/wp-json/wc/store/v1";

// Category slugs we surface on the homepage, in display order. The live store
// also exposes per-series categories (e.g. METRO) that we intentionally skip.
const CATEGORY_SLUGS = ["tile-collections", "watermark-mosaics", "depth-markers"];

const PER_CATEGORY = 100;

// The homepage catalog shows this exact set of series, in this order. Anything
// else in Tile Collections is still reachable via the live store link.
const TILE_SERIES = [
  "DORIS Series",
  "EROS 600 Series",
  "FLORA Series",
  "HEX Series",
  "KAWA Series",
  "METRO Series",
  "NAMI 100 Series",
  "NAMI 600 Series",
];

// Other categories are not rendered on the homepage; keep a small sample so the
// data stays useful if they are surfaced again.
const OTHER_CATEGORY_LIMIT = 8;

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
  return response.json();
}

async function main() {
  try {
    const allCategories = await getJson(`${API}/products/categories?per_page=50`);
    const categories = CATEGORY_SLUGS.map((slug) => {
      const match = allCategories.find((c) => c.slug === slug);
      if (!match) throw new Error(`category "${slug}" not found on the live store`);
      return match;
    });

    const products = [];
    for (const category of categories) {
      const batch = await getJson(`${API}/products?per_page=${PER_CATEGORY}&category=${category.id}`);

      // Tile Collections is curated to TILE_SERIES order; other categories just
      // take the first few the store returns.
      const selected =
        category.slug === "tile-collections"
          ? TILE_SERIES.map((name) => {
              const match = batch.find((p) => p.name === name);
              if (!match) throw new Error(`series "${name}" not found in Tile Collections`);
              return match;
            })
          : batch.slice(0, OTHER_CATEGORY_LIMIT);

      for (const product of selected) {
        products.push({
          id: product.id,
          name: product.name,
          permalink: product.permalink,
          image: product.images?.[0]?.src ?? "",
          imageAlt: product.images?.[0]?.alt || product.name,
          description: product.short_description ?? "",
          on_sale: Boolean(product.on_sale),
          categorySlug: category.slug,
        });
      }
    }

    const lines = [
      "export type FujiwaProduct = {",
      "  id: number;",
      "  name: string;",
      "  permalink: string;",
      "  image: string;",
      "  imageAlt: string;",
      "  description: string;",
      "  on_sale: boolean;",
      "  categorySlug: string;",
      "};",
      "",
      "export type FujiwaCategory = {",
      "  slug: string;",
      "  name: string;",
      "  permalink: string;",
      "  count: number;",
      "};",
      "",
      "export const fujiwaCategories: FujiwaCategory[] = [",
      ...categories.map((category) => {
        const item = {
          slug: category.slug,
          name: category.name,
          permalink: category.permalink,
          count: category.count ?? 0,
        };
        return `  ${JSON.stringify(item, null, 2).replace(/\n/g, "\n  ")},`;
      }),
      "];",
      "",
      "export const fujiwaProducts: FujiwaProduct[] = [",
      ...products.map((product) => `  ${JSON.stringify(product, null, 2).replace(/\n/g, "\n  ")},`),
      "];",
      "",
    ];

    await mkdir(resolve(process.cwd(), "src/data"), { recursive: true });
    await writeFile(target, `${lines.join("\n")}\n`, "utf8");
    console.log(`[sync-fujiwa-products] wrote ${products.length} products to ${target}`);
  } catch (error) {
    fallbackNotice(`using existing local product snapshot (${error instanceof Error ? error.message : String(error)})`);
  }
}

await main();

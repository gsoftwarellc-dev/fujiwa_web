import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const target = resolve(process.cwd(), "src/data/fujiwa-products.ts");
const fallbackNotice = (message) => {
  console.warn(`[sync-fujiwa-products] ${message}`);
};

async function main() {
  try {
    const response = await fetch("https://www.fujiwatiles.com/wp-json/wc/store/v1/products?per_page=8");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const products = await response.json();
    const lines = [
      "export type FujiwaProduct = {",
      "  id: number;",
      "  name: string;",
      "  permalink: string;",
      "  image: string;",
      "  imageAlt: string;",
      "  description: string;",
      "  on_sale: boolean;",
      "};",
      "",
      "export const fujiwaProducts: FujiwaProduct[] = [",
      ...products.map((product) => {
        const item = {
          id: product.id,
          name: product.name,
          permalink: product.permalink,
          image: product.images?.[0]?.src ?? "",
          imageAlt: product.images?.[0]?.alt || product.name,
          description: product.short_description ?? "",
          on_sale: Boolean(product.on_sale),
        };
        return `  ${JSON.stringify(item, null, 2).replace(/\n/g, "\n  ")},`;
      }),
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

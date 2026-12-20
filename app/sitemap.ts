import { links, demo, domain } from "../config/business";
import { products } from "../data/products";
export default function sitemap() {
  return demo
    ? []
    : [
        ...links.map(([url]) => url),
        ...products.map((p) => "/produto/" + p.slug),
      ].map((path) => ({ url: domain + path }));
}

export const dynamic = "force-static";

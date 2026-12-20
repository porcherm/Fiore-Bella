import { demo, domain } from "../config/business";
export default function robots() {
  return demo
    ? { rules: { userAgent: "*", disallow: "/" } }
    : {
        rules: { userAgent: "*", allow: "/" },
        sitemap: domain + "/sitemap.xml",
      };
}

export const dynamic = "force-static";

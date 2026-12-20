import { demo, domain, business as b } from "../config/business";
export function seo(
  path: string,
  title: string,
  description: string,
  image = "hero",
) {
  return {
    title,
    description,
    ...(!demo && {
      metadataBase: new URL(domain!),
      alternates: { canonical: path },
    }),
    openGraph: {
      siteName: b.name,
      title,
      description,
      locale: "pt_BR",
      type: "website" as const,
      ...(!demo && { url: path, images: ["/images/" + image + ".webp"] }),
    },
  };
}

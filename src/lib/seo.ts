// Central SEO helper — canonical URLs, Open Graph and Twitter tags per page.

export const SITE_URL = "https://stmaryshsr.com";
export const SITE_NAME = "St. Mary's School, Hisar";

export const DEFAULT_OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/3c0057c1-04bf-4306-acf4-e9814d3131c8/id-preview-23bd6295--a226d5ed-4d9b-42bd-9fe2-1318637bc152.lovable.app-1777111331112.png";

export interface PageHeadInput {
  /** Route path, always starting with "/" (use "/" for the home page). */
  path: string;
  title: string;
  description: string;
  /** Absolute https URL only. Falls back to the site share image. */
  image?: string;
  type?: "website" | "article";
}

export function canonicalURL(path: string): string {
  return new URL(path, SITE_URL).href.replace(/(.+)\/$/, "$1") || SITE_URL;
}

export function pageHead({ path, title, description, image, type = "website" }: PageHeadInput) {
  const url = path === "/" ? `${SITE_URL}/` : canonicalURL(path);
  const img = image && /^https:\/\//.test(image) ? image : DEFAULT_OG_IMAGE;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:image", content: img },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          description,
          url,
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        }),
      },
    ],
  };
}

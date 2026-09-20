import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import { SITE_NAME, SITE_URL } from "@/lib/seo";
import appCss from "../styles.css?url";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="font-display text-8xl text-primary">404</div>
        <h2 className="mt-4 font-display text-2xl">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "St. Mary's School — Tosham Road, Hisar, Haryana (CBSE)" },
      {
        name: "description",
        content:
          "St. Mary's School, Tosham Road, Hisar — a CBSE co‑educational institution offering Humanities, Science and Commerce streams under the National Education Policy.",
      },
      { property: "og:title", content: "St. Mary's School — Hisar, Haryana" },
      { property: "og:description", content: "CBSE co‑educational school on Tosham Road, Hisar offering Humanities, Science and Commerce streams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "keywords", content: "St. Mary's School Hisar, St. Mary's School, Hisar, SMS Hisar, CBSE school Hisar, Tosham Road school Hisar, school admissions Hisar Haryana" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: "St. Mary's School, Hisar" },
      { name: "theme-color", content: "#0e6b4f" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: SITE_NAME },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "School",
          "@id": `${SITE_URL}/#school`,
          name: "St. Mary's School",
          alternateName: ["St. Mary's School, Hisar", "SMS Hisar"],
          description:
            "CBSE co-educational school on Tosham Road, Hisar offering Humanities, Science and Commerce streams under the National Education Policy.",
          url: `${SITE_URL}/`,
          telephone: ["+91-8607777930", "+91-8607777931", "+91-8295052282"],
          email: "stmary9hsr.hr@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Tosham Road, 6 KM Stone",
            addressLocality: "Hisar",
            addressRegion: "Haryana",
            postalCode: "125005",
            addressCountry: "IN",
          },
          sameAs: [
            "https://www.facebook.com/775351295910252",
            "https://www.instagram.com/st.marysschoolhisar",
            "https://www.youtube.com/@st.marysschoolhisar6670",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          publisher: { "@id": `${SITE_URL}/#school` },
          inLanguage: "en-IN",
        }),
      },
    ],

    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}

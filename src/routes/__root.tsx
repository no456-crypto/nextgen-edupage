import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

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
      { name: "twitter:title", content: "St. Mary's School — Hisar, Haryana" },
      { name: "twitter:description", content: "CBSE co‑educational school on Tosham Road, Hisar offering Humanities, Science and Commerce streams." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/3c0057c1-04bf-4306-acf4-e9814d3131c8/id-preview-23bd6295--a226d5ed-4d9b-42bd-9fe2-1318637bc152.lovable.app-1777111331112.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/3c0057c1-04bf-4306-acf4-e9814d3131c8/id-preview-23bd6295--a226d5ed-4d9b-42bd-9fe2-1318637bc152.lovable.app-1777111331112.png" },
      { name: "keywords", content: "St. Mary's School Hisar, SMS Hisar, CBSE school Hisar, Tosham Road school, best school Hisar Haryana, admissions 2026-27, co-educational school" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "author", content: "Saint Mary's School" },
      { name: "theme-color", content: "#0e6b4f" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: "St. Mary's School, Hisar" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "School",
          name: "St. Mary's School",
          alternateName: "SMS Hisar",
          description:
            "CBSE co-educational school on Tosham Road, Hisar offering Humanities, Science and Commerce streams under the National Education Policy.",
          url: "https://nextgen-edupage.lovable.app",
          telephone: ["+91-8607777930", "+91-8607777931", "+91-8295052282"],
          email: "stmary9hsr.hr@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Tosham Road",
            addressLocality: "Hisar",
            addressRegion: "Haryana",
            postalCode: "125005",
            addressCountry: "IN",
          },
          sameAs: ["https://www.smshisar.org"],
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

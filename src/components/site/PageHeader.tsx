import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SITE_URL } from "@/lib/seo";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; to?: string }[];
}

export function PageHeader({ eyebrow, title, description, breadcrumbs }: Props) {
  const breadcrumbLd = breadcrumbs?.length
    ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.label,
          ...(b.to ? { item: new URL(b.to, SITE_URL).href } : {}),
        })),
      })
    : null;

  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden bg-gradient-cream">
      {breadcrumbLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbLd }} />
      )}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground mb-5 animate-fade-in">
            {breadcrumbs.map((b, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
                {b.to ? (
                  <Link to={b.to} className="hover:text-primary focus-visible:underline">{b.label}</Link>
                ) : (
                  <span className="text-foreground" aria-current="page">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft/50 px-3 py-1 text-xs uppercase tracking-[0.18em] text-primary mb-5 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-balance max-w-4xl animate-fade-up">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground text-pretty animate-fade-up" style={{ animationDelay: "0.1s" }}>
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

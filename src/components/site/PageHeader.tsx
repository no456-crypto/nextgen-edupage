import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; to?: string }[];
}

export function PageHeader({ eyebrow, title, description, breadcrumbs }: Props) {
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden bg-gradient-cream">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {breadcrumbs && (
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-5 animate-fade-in">
            {breadcrumbs.map((b, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {b.to ? (
                  <Link to={b.to} className="hover:text-primary">{b.label}</Link>
                ) : (
                  <span className="text-foreground">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft/50 px-3 py-1 text-xs uppercase tracking-[0.18em] text-primary mb-5 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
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

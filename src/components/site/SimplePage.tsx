import { ContentPage } from "@/components/site/ContentPage";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import type { ComponentType, ReactNode } from "react";

export interface SimplePageProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; to?: string }[];
  /** rich body */
  children: ReactNode;
}

export function SimplePage(p: SimplePageProps) {
  return (
    <SiteLayout>
      <ContentPage {...p}>{p.children}</ContentPage>
    </SiteLayout>
  );
}

/** Two-column prose + sidebar quick links */
export function ProseLayout({
  children, sidebar,
}: { children: ReactNode; sidebar?: ReactNode }) {
  return (
    <div className="grid lg:grid-cols-12 gap-12">
      <article className="lg:col-span-8 prose-content">{children}</article>
      {sidebar && <aside className="lg:col-span-4 space-y-6">{sidebar}</aside>}
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-5 text-foreground/85 leading-relaxed [&>h2]:font-display [&>h2]:text-2xl [&>h2]:lg:text-3xl [&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:text-foreground [&>h3]:font-display [&>h3]:text-xl [&>h3]:mt-8 [&>h3]:mb-2 [&>h3]:text-foreground [&>p]:text-base [&>p]:lg:text-lg [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:space-y-2">
      {children}
    </div>
  );
}

export function CalloutCard({ title, items, to, ctaLabel }: { title: string; items: string[]; to?: string; ctaLabel?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="font-display text-lg mb-4">{title}</div>
      <ul className="space-y-2.5 text-sm">
        {items.map((it) => (
          <li key={it} className="flex gap-2">
            <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
      {to && (
        <Link to={to} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          {ctaLabel || "Learn more"} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export function PersonCard({
  name, role, initials, message, color = "primary", photo,
}: { name: string; role: string; initials: string; message: string; color?: "primary" | "gold"; photo?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className={`p-6 flex flex-col sm:flex-row gap-6 items-start ${color === "primary" ? "bg-primary-soft" : "bg-gold/15"}`}>
        {photo ? (
          <img
            src={photo}
            alt={name}
            className="h-40 w-40 sm:h-48 sm:w-48 rounded-2xl object-cover shrink-0 shadow-soft"
          />
        ) : (
          <div className={`h-16 w-16 rounded-full grid place-items-center font-display text-xl shrink-0 ${color === "primary" ? "bg-primary text-primary-foreground" : "bg-gold text-gold-foreground"}`}>
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <div className="font-display text-xl">{name}</div>
          <div className="text-sm text-muted-foreground">{role}</div>
        </div>
      </div>
      <div className="p-6 text-sm leading-relaxed text-foreground/80 whitespace-pre-line">{message}</div>
    </div>
  );
}

export function Stat({ v, l }: { v: string; l: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="font-display text-3xl text-primary">{v}</div>
      <div className="text-sm text-muted-foreground mt-1">{l}</div>
    </div>
  );
}

export function GridList<T>({ items, render, cols = 3 }: { items: T[]; render: (item: T, i: number) => ReactNode; cols?: 2 | 3 | 4 }) {
  const cls = cols === 2 ? "sm:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return <div className={`grid gap-5 ${cls}`}>{items.map(render)}</div>;
}

export function IconTile({ icon: Icon, title, description }: { icon: ComponentType<{ className?: string }>; title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 hover-lift">
      <div className="h-11 w-11 rounded-lg bg-primary-soft text-primary grid place-items-center mb-4">
        <Icon className="h-5 w-5" />
      </div>
      <div className="font-display text-lg">{title}</div>
      <p className="text-sm text-muted-foreground mt-1.5">{description}</p>
    </div>
  );
}

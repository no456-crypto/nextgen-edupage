import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentType } from "react";

interface FeatureCardProps {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  to?: string;
  className?: string;
}

export function FeatureCard({ icon: Icon, title, description, to, className }: FeatureCardProps) {
  const content = (
    <>
      <div className="h-12 w-12 rounded-xl bg-primary-soft text-primary grid place-items-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-display text-xl mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      {to && (
        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          Learn more <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      )}
    </>
  );

  const cls = cn(
    "group relative rounded-2xl border border-border bg-card p-6 lg:p-7 hover-lift",
    className
  );

  return to ? (
    <Link to={to} className={cls}>{content}</Link>
  ) : (
    <div className={cls}>{content}</div>
  );
}

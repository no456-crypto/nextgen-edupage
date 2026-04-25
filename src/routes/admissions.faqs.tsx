import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

const faqs = [
  { q: "What is the minimum age for Pre‑Nursery?", a: "A child must be 3 years old as on 31 March of the admission year." },
  { q: "Is there an entrance test?", a: "There is no written test up to Class V. From Class VI onward, applicants take a short subject‑aptitude assessment." },
  { q: "Do you offer transport?", a: "Yes. We operate 28 air‑conditioned buses across Hisar, with GPS tracking and trained female attendants on every bus." },
  { q: "What languages are offered?", a: "English (compulsory), Hindi, Sanskrit, French and (from Class IX) German." },
  { q: "Are sibling concessions available?", a: "Yes — a 5% concession on tuition for the second and subsequent siblings enrolled simultaneously." },
  { q: "What is the teacher‑student ratio?", a: "1:14 across the school; 1:10 in the Pre‑Primary section." },
  { q: "Do you offer scholarships?", a: "Yes — merit scholarships at Class IX and XI entry, and need‑based concessions reviewed annually." },
  { q: "Can my child join mid‑session?", a: "Subject to seat availability and a brief evaluation. Please write to the admissions office." },
];

export const Route = createFileRoute("/admissions/faqs")({
  head: () => ({ meta: [{ title: "Admission FAQs — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Admissions" title="Frequently Asked Questions" breadcrumbs={[{ label: "Admissions" }, { label: "FAQs" }]}>
      <div className="space-y-3 max-w-3xl">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-border bg-card p-6 open:shadow-soft">
            <summary className="cursor-pointer font-display text-lg flex justify-between items-start gap-4">
              {f.q}
              <span className="text-primary text-2xl leading-none group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </SimplePage>
  ),
});

import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

const faqs = [
  {
    q: "What is the age range for students at the school?",
    a: "The school has children from 2 years to 18 years old, studying from Foundation to Grade 12.",
  },
  {
    q: "Does St. Mary's provide support for students with special needs and learning difficulties?",
    a: "Yes. St. Mary's has trained specialists for the education of children with different needs. These teachers can work across the spectrum of children with special needs. Apart from special educators, each teacher is trained to cater to individual needs.",
  },
  {
    q: "What are the school hours and working days?",
    a: "Summers — Classes I–V: 8:00 a.m. to 1:40 p.m.; Classes VI–XII: 7:00 a.m. to 12:30 p.m. Winters — Classes I–V: 8:30 a.m. to 2:10 p.m.; Classes VI–XII: 7:30 a.m. to 1:00 p.m.",
  },
  {
    q: "What is the average class size?",
    a: "The average class size is around 40. In Primary School there are Assistant Teachers who also support differentiated learning.",
  },
  {
    q: "What is the student–teacher ratio?",
    a: "The student–teacher ratio is approximately 20:1.",
  },
  {
    q: "When can I visit the school?",
    a: "Please call +91 8295052282 to fix an appointment with the Admission Manager any time between 8:00 a.m. and 4:30 p.m., Monday to Saturday.",
  },
  {
    q: "What second languages does St. Mary's offer?",
    a: "St. Mary's is planning to start courses in German and French. Currently, English (compulsory), Hindi and Sanskrit are taught as languages.",
  },
  {
    q: "When can I apply for admission?",
    a: "The ideal time to approach us is between January and March if the student wishes to join from the beginning of the academic year. Admissions remain open throughout the year to accommodate students of transient nature coming from the same curriculum, subject to seat availability.",
  },
];

export const Route = createFileRoute("/admissions/faqs")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/admissions/faqs",
    title: "Admission FAQs — St. Mary's School, Hisar",
    description: "Frequently asked questions about admission to St. Mary's School, Tosham Road, Hisar.",
  }),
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

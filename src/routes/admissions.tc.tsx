import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/admissions/tc")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/admissions/tc",
    title: "Transfer Certificate — Saint Mary's",
    description: "How to apply for a Transfer Certificate from St. Mary's School, Hisar.",
  }),
  component: () => (
    <SimplePage eyebrow="Admissions" title="Transfer Certificate" breadcrumbs={[{ label: "Admissions" }, { label: "Transfer Certificate" }]}>
      <Prose>
        <h2>How to apply for a TC</h2>
        <ol>
          <li>Submit a written request, signed by the parent, to the school office at least 30 days in advance.</li>
          <li>Settle all outstanding dues — tuition, library, transport.</li>
          <li>Return all school‑issued items: ID card, library books, sports kit etc.</li>
          <li>Collect the Transfer Certificate, signed by the Principal, in person or by registered post.</li>
        </ol>
        <h2>Duplicate TC</h2>
        <p>A duplicate may be issued on payment of ₹500 and submission of a sworn affidavit, subject to verification of records.</p>
      </Prose>
    </SimplePage>
  ),
});

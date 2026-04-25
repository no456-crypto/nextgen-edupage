import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

const fees = [
  ["Pre‑Nursery", "5,200", "32,500", "—"],
  ["Nursery – UKG", "5,800", "36,000", "—"],
  ["Class I – V", "6,400", "42,000", "1,800"],
  ["Class VI – VIII", "7,200", "48,000", "2,200"],
  ["Class IX – X", "8,400", "54,000", "2,600"],
  ["Class XI – XII (Sci/Com)", "9,600", "62,000", "3,000"],
  ["Class XI – XII (Hum)", "9,000", "58,000", "2,800"],
];

export const Route = createFileRoute("/admissions/fees")({
  head: () => ({ meta: [{ title: "Fee Structure 2025–26 — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Admissions" title="Fee Structure · 2025–26" description="Fees listed in Indian Rupees. One‑time admission fee of ₹25,000 is payable at enrolment." breadcrumbs={[{ label: "Admissions" }, { label: "Fee Structure" }]}>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-primary-soft text-primary text-left">
            <tr>
              <th className="px-5 py-4 font-display">Class</th>
              <th className="px-5 py-4 font-display">Monthly Tuition (₹)</th>
              <th className="px-5 py-4 font-display">Annual Charges (₹)</th>
              <th className="px-5 py-4 font-display">Lab Fees (₹)</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((r) => (
              <tr key={r[0]} className="border-t border-border">
                {r.map((c, i) => <td key={i} className="px-5 py-4">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-sm text-muted-foreground max-w-3xl">Transport, meals and uniform charges are billed separately. A 5% sibling concession applies. Sibling‑of‑alumni concessions and merit scholarships are available — please write to <a className="text-primary underline" href="mailto:admissions@saintmarys.edu.in">admissions@saintmarys.edu.in</a>.</p>
    </SimplePage>
  ),
});

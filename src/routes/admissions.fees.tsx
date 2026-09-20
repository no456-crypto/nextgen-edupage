import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

const compositeFees: { cls: string; monthly: string; quarterly: string }[] = [
  { cls: "Classes I & II", monthly: "4,900", quarterly: "14,700" },
  { cls: "Classes III & IV", monthly: "5,100", quarterly: "15,300" },
  { cls: "Classes V & VI", monthly: "5,450", quarterly: "16,350" },
  { cls: "Classes VII & VIII", monthly: "6,400", quarterly: "19,200" },
  { cls: "Classes IX & X", monthly: "6,800", quarterly: "20,400" },
  { cls: "Classes XI & XII — Commerce", monthly: "7,000", quarterly: "21,000" },
  { cls: "Classes XI & XII — Non‑Medical", monthly: "7,000", quarterly: "21,000" },
  { cls: "Classes XI & XII — Medical", monthly: "7,000", quarterly: "21,000" },
  { cls: "Classes XI & XII — Humanities", monthly: "7,000", quarterly: "21,000" },
];

const newAdmissionPrePrimary = [
  { item: "Prospectus & Entrance Test Fee", amount: "700", note: "Non‑Refundable" },
  { item: "Registration Fee", amount: "7,000", note: "Non‑Refundable" },
  { item: "Admission Fee", amount: "9,000", note: "Non‑Refundable" },
  { item: "Miscellaneous (I‑Card, Almanac, Group Picture, Medical & Health Aid, Insurance, School Magazine etc.)", amount: "750", note: "All students — new & old" },
  { item: "Security Deposit", amount: "3,000", note: "Refundable" },
  { item: "Total", amount: "20,450", note: "" },
];

const newAdmissionSeniorSec = [
  { item: "Prospectus", amount: "700", note: "Non‑Refundable (all students)" },
  { item: "Registration Fee", amount: "10,500", note: "Exempted for students scoring above 90% in Class X Boards" },
  { item: "Admission Fee", amount: "10,500", note: "Non‑Refundable" },
  { item: "Miscellaneous", amount: "750", note: "All students — new & old" },
  { item: "Security Deposit", amount: "5,000", note: "Refundable" },
  { item: "Total", amount: "27,450", note: "" },
];

const smsStudentsSeniorSec = [
  { item: "Admission Form", amount: "700", note: "Non‑Refundable (all students)" },
  { item: "Registration Fee", amount: "5,000", note: "Exempted for students scoring above 80% in Class X Boards" },
  { item: "Admission Fee", amount: "5,000", note: "Non‑Refundable" },
  { item: "Miscellaneous", amount: "750", note: "All students — new & old" },
  { item: "Security Deposit", amount: "5,000", note: "Refundable" },
  { item: "Total", amount: "16,050", note: "" },
];

export const Route = createFileRoute("/admissions/fees")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/admissions/fees",
    title: "Fee Structure 2026–27 — Saint Mary's School, Hisar",
    description: "Saint Mary's School, Tosham Road, Hisar — official fee structure for the academic session 2026–27, effective 01 April 2026.",
  }),
  component: FeesPage,
});

function FeeTable({ rows }: { rows: { item: string; amount: string; note: string }[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-primary-soft text-primary text-left">
          <tr>
            <th className="px-5 py-4 font-display">Particular</th>
            <th className="px-5 py-4 font-display whitespace-nowrap">Amount (₹)</th>
            <th className="px-5 py-4 font-display">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => {
            const isTotal = r.item.toLowerCase() === "total";
            return (
              <tr key={idx} className={`border-t border-border ${isTotal ? "bg-muted/40 font-medium" : ""}`}>
                <td className="px-5 py-4">{r.item}</td>
                <td className="px-5 py-4 whitespace-nowrap">{r.amount}</td>
                <td className="px-5 py-4 text-muted-foreground">{r.note}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function FeesPage() {
  return (
    <SimplePage
      eyebrow="Admissions"
      title="Fee Structure · 2026–27"
      description="Saint Mary's School, Tosham Road, Hisar. Effective from 01 April 2026. All amounts are in Indian Rupees (₹)."
      breadcrumbs={[{ label: "Admissions" }, { label: "Fee Structure" }]}
    >
      {/* Composite Fee */}
      <h2 className="font-display text-2xl mb-4">Composite Tuition Fee — All Classes</h2>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-primary-soft text-primary text-left">
            <tr>
              <th className="px-5 py-4 font-display">Class</th>
              <th className="px-5 py-4 font-display whitespace-nowrap">Monthly Fee (₹)</th>
              <th className="px-5 py-4 font-display whitespace-nowrap">Quarterly Fee (₹)</th>
            </tr>
          </thead>
          <tbody>
            {compositeFees.map((r) => (
              <tr key={r.cls} className="border-t border-border">
                <td className="px-5 py-4">{r.cls}</td>
                <td className="px-5 py-4 whitespace-nowrap">{r.monthly}</td>
                <td className="px-5 py-4 whitespace-nowrap">{r.quarterly}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        For Saint Mary's UKG students: ₹14,700 + ₹9,000 + ₹750 + ₹3,000 = <strong>₹27,450</strong>.
      </p>

      {/* New Admission — Pre-Primary to Class X */}
      <h2 className="font-display text-2xl mt-12 mb-4">New Admission — Classes Pre‑Nursery to X</h2>
      <FeeTable rows={newAdmissionPrePrimary} />

      {/* New Admission — Sr. Secondary */}
      <h2 className="font-display text-2xl mt-12 mb-4">New Admission — Classes XI & XII (All Streams)</h2>
      <FeeTable rows={newAdmissionSeniorSec} />

      {/* SMS continuing students — XI & XII */}
      <h2 className="font-display text-2xl mt-12 mb-4">Continuing Saint Mary's Students — Classes XI & XII</h2>
      <FeeTable rows={smsStudentsSeniorSec} />

      <div className="mt-10 rounded-2xl border border-border bg-primary-soft/40 p-6 text-sm text-foreground/80 space-y-2">
        <p><strong>Notes:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Transport, uniform and meal charges are billed separately.</li>
          <li>Security deposit is refundable on completion of schooling, less any dues.</li>
          <li>Miscellaneous fee covers I‑Card, Almanac, group photograph, medical & health aid, insurance and school magazine.</li>
          <li>Sibling and merit‑based concessions may be available — please contact the school office at <a className="text-primary underline" href="mailto:stmary9hsr.hr@gmail.com">stmary9hsr.hr@gmail.com</a> or call 8607777930.</li>
        </ul>
      </div>
    </SimplePage>
  );
}

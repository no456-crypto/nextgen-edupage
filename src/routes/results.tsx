import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

const rows = [
  { cls: "Class X", y: "2025–26", reg: 259, pass: 259, pct: "100%" },
  { cls: "Class X", y: "2024–25", reg: 224, pass: 224, pct: "100%" },
  { cls: "Class X", y: "2023–24", reg: 248, pass: 248, pct: "100%" },
  { cls: "Class XII", y: "2025–26", reg: 100, pass: 100, pct: "100%" },
  { cls: "Class XII", y: "2024–25", reg: 108, pass: 108, pct: "100%" },
  { cls: "Class XII", y: "2023–24", reg: 107, pass: 107, pct: "100%" },
];

export const Route = createFileRoute("/results")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/results",
    title: "Results — St. Mary's School, Hisar",
    description: "Class X and Class XII CBSE Board results at St. Mary's School, Hisar — three consecutive years of 100% pass.",
  }),
  component: () => (
    <SimplePage eyebrow="Academics" title="CBSE Board Results" description="Three consecutive years of 100% pass at both Class X and Class XII." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Results" }]}>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-primary-soft text-primary text-left">
            <tr>
              <th className="px-5 py-4 font-display">Class</th>
              <th className="px-5 py-4 font-display">Year</th>
              <th className="px-5 py-4 font-display">Registered</th>
              <th className="px-5 py-4 font-display">Passed</th>
              <th className="px-5 py-4 font-display">Pass %</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.cls + r.y} className="border-t border-border">
                <td className="px-5 py-4">{r.cls}</td>
                <td className="px-5 py-4">{r.y}</td>
                <td className="px-5 py-4">{r.reg}</td>
                <td className="px-5 py-4">{r.pass}</td>
                <td className="px-5 py-4 text-primary font-medium">{r.pct}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-10">
        <Prose>
          <h2>Recent toppers · Session 2022–23</h2>
          <p><strong>Class XII</strong> stream toppers: Jiten, Mitul, Damini, Krishta, Manya and Sanya.</p>
          <p><strong>Class X:</strong> Tvisha, Anshul, Mahima, Khushi, Dipesh, Smriddhi, Tamanna, Shivam, Pallavi, Sabhay and Bhavi Jain — with many other students above 90%.</p>
        </Prose>
      </div>
    </SimplePage>
  ),
});

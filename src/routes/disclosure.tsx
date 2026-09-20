import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

const general: [string, string][] = [
  ["Name of the school", "St. Mary's School"],
  ["Affiliation No.", "530444"],
  ["School Code", "40430"],
  ["Complete address with PIN", "Tosham Road, 6th KM Stone, Hisar, Haryana — 125005"],
  ["Principal & Qualification", "Mrs. Shailly Mehta (M.Sc., B.Ed.)"],
  ["School Email", "stmary9hsr.hr@gmail.com"],
  ["Contact (Landline / Mobile)", "8607777930, 8607777931, 8295052282"],
];

const staff: [string, string][] = [
  ["Principal", "01"],
  ["Total no. of Teachers", "103 (PGT — 15, TGT — 46, PRT — 36)"],
  ["Teacher–Section ratio", "1 : 1.5"],
  ["Special Educator", "Gagandeep Kaur Hundal · 8607777930"],
  ["Counsellor & Wellness Teacher", "Shaifi Bhutani · 9034759498 · shaifi85@gmail.com"],
];

const infra: [string, string][] = [
  ["Total campus area (sq. m)", "11,938"],
  ["No. of classrooms", "71"],
  ["Laboratory sizes (sq. m)", "Physics / Biology / Maths Lab — 576 · Chemistry Lab — 700 · Computer Sc. Lab & Library — 804 · Junior Computer Lab — 760"],
  ["Internet facility", "Yes"],
  ["Girls' toilets", "25"],
  ["Boys' toilets", "25"],
];

const docs = [
  "Affiliation / upgradation letter & recent extension of affiliation",
  "Societies / Trust / Company registration / renewal certificate",
  "No Objection Certificate (NOC) issued",
  "Building Safety Certificate as per the National Building Code",
  "Fire Safety Certificate issued by the competent authority",
  "D.E.O. certificate submitted by the school for affiliation / upgradation / extension",
  "Hygienic & Sanitation Certificate",
  "Water & Sanitation Certificate",
  "Certificate of Land",
];

const academic = [
  "Fee structure of the school",
  "Annual academic calendar",
  "List of School Management Committee (SMC)",
  "Activity Calendar",
];

const results: { cls: string; rows: { y: string; reg: string; pass: string; pct: string }[] }[] = [
  {
    cls: "Class X",
    rows: [
      { y: "2025–26", reg: "259", pass: "259", pct: "100%" },
      { y: "2024–25", reg: "224", pass: "224", pct: "100%" },
      { y: "2023–24", reg: "248", pass: "248", pct: "100%" },
    ],
  },
  {
    cls: "Class XII",
    rows: [
      { y: "2025–26", reg: "100", pass: "100", pct: "100%" },
      { y: "2024–25", reg: "108", pass: "108", pct: "100%" },
      { y: "2023–24", reg: "107", pass: "107", pct: "100%" },
    ],
  },
];

function KV({ rows }: { rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full text-sm">
        <tbody>
          {rows.map(([k, v], i) => (
            <tr key={k} className={i ? "border-t border-border" : ""}>
              <td className="px-5 py-4 font-medium w-1/3 align-top">{k}</td>
              <td className="px-5 py-4 text-foreground/80">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Route = createFileRoute("/disclosure")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/disclosure",
    title: "Mandatory Public Disclosure — St. Mary's School, Hisar",
    description: "CBSE Mandatory Public Disclosure: affiliation, documents, results and infrastructure for St. Mary's School, Hisar.",
  }),
  component: () => (
    <SimplePage
      eyebrow="Statutory"
      title="Mandatory Public Disclosure"
      description="As required by the Central Board of Secondary Education (CBSE)."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Mandatory Disclosure" }]}
    >
      <h2 className="font-display text-2xl mb-4">A · General Information</h2>
      <KV rows={general} />

      <h2 className="font-display text-2xl mt-12 mb-4">B · Documents & Information</h2>
      <div className="rounded-2xl border border-border bg-card p-6">
        <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground/85">
          {docs.map((d) => <li key={d}>{d}</li>)}
        </ol>
        <p className="text-xs text-muted-foreground mt-4">
          Self-attested copies of the above documents are uploaded by the Chairman / Manager / Secretary &amp;
          Principal. In case any uploaded document is later found not genuine, the school shall be liable for action as
          per norms.
        </p>
      </div>

      <h2 className="font-display text-2xl mt-12 mb-4">C · Result & Academics</h2>
      <div className="rounded-2xl border border-border bg-card p-6 mb-6">
        <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground/85">
          {academic.map((d) => <li key={d}>{d}</li>)}
        </ol>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {results.map((r) => (
          <div key={r.cls} className="overflow-x-auto rounded-2xl border border-border bg-card">
            <div className="px-5 py-3 bg-primary-soft text-primary font-display">{r.cls}</div>
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Year</th>
                  <th className="px-5 py-3 font-medium">Registered</th>
                  <th className="px-5 py-3 font-medium">Passed</th>
                  <th className="px-5 py-3 font-medium">Pass %</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((row) => (
                  <tr key={row.y} className="border-t border-border">
                    <td className="px-5 py-3">{row.y}</td>
                    <td className="px-5 py-3">{row.reg}</td>
                    <td className="px-5 py-3">{row.pass}</td>
                    <td className="px-5 py-3">{row.pct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <h2 className="font-display text-2xl mt-12 mb-4">D · Staff (Teaching)</h2>
      <KV rows={staff} />

      <h2 className="font-display text-2xl mt-12 mb-4">E · School Infrastructure</h2>
      <KV rows={infra} />
    </SimplePage>
  ),
});

import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Stat, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/excellence")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/about/excellence",
    title: "Academic Excellence — St. Mary's School, Hisar",
    description: "Academic excellence at St. Mary's School, Hisar \u2014 results, teaching practice and student achievement.",
  }),
  component: () => (
    <SimplePage eyebrow="About" title="Academic Excellence" description="Excellence in Academics is the hallmark of any good institution — our results reflect a consistent upward graph." breadcrumbs={[{ label: "About", to: "/about" }, { label: "Academic Excellence" }]}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Stat v="100%" l="Class X pass rate (3 yrs)" />
        <Stat v="100%" l="Class XII pass rate (3 yrs)" />
        <Stat v="259" l="Class X students · 2025–26" />
        <Stat v="100" l="Class XII students · 2025–26" />
      </div>
      <div className="mt-12">
        <Prose>
          <h2>CBSE Results — recent sessions</h2>
          <p>The sincere efforts of students in the CBSE Exams have consistently brought laurels to the school.</p>
          <div className="not-prose overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-primary-soft text-primary text-left">
                <tr>
                  <th className="px-5 py-4 font-display">Year</th>
                  <th className="px-5 py-4 font-display">Class X — Registered</th>
                  <th className="px-5 py-4 font-display">Passed</th>
                  <th className="px-5 py-4 font-display">Pass %</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border"><td className="px-5 py-4">2025–26</td><td className="px-5 py-4">259</td><td className="px-5 py-4">259</td><td className="px-5 py-4">100%</td></tr>
                <tr className="border-t border-border"><td className="px-5 py-4">2024–25</td><td className="px-5 py-4">224</td><td className="px-5 py-4">224</td><td className="px-5 py-4">100%</td></tr>
                <tr className="border-t border-border"><td className="px-5 py-4">2023–24</td><td className="px-5 py-4">248</td><td className="px-5 py-4">248</td><td className="px-5 py-4">100%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="not-prose overflow-x-auto rounded-2xl border border-border bg-card mt-4">
            <table className="w-full text-sm">
              <thead className="bg-primary-soft text-primary text-left">
                <tr>
                  <th className="px-5 py-4 font-display">Year</th>
                  <th className="px-5 py-4 font-display">Class XII — Registered</th>
                  <th className="px-5 py-4 font-display">Passed</th>
                  <th className="px-5 py-4 font-display">Pass %</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border"><td className="px-5 py-4">2025–26</td><td className="px-5 py-4">100</td><td className="px-5 py-4">100</td><td className="px-5 py-4">100%</td></tr>
                <tr className="border-t border-border"><td className="px-5 py-4">2024–25</td><td className="px-5 py-4">108</td><td className="px-5 py-4">108</td><td className="px-5 py-4">100%</td></tr>
                <tr className="border-t border-border"><td className="px-5 py-4">2023–24</td><td className="px-5 py-4">107</td><td className="px-5 py-4">107</td><td className="px-5 py-4">100%</td></tr>
              </tbody>
            </table>
          </div>
          <h2>Toppers · Session 2022–23</h2>
          <p>
            <strong>Class XII</strong> stream toppers: Jiten, Mitul, Damini, Krishta, Manya and Sanya.
          </p>
          <p>
            <strong>Class X:</strong> Tvisha, Anshul, Mahima, Khushi, Dipesh, Smriddhi, Tamanna, Shivam, Pallavi, Sabhay
            and Bhavi Jain scored the highest percentage, with many other students above 90%.
          </p>
          <p className="italic text-muted-foreground">"A dream becomes a goal when action is taken towards its achievement."</p>
        </Prose>
      </div>
    </SimplePage>
  ),
});

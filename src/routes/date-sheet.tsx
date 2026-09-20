import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

const items = [
  { date: "30-04-2026", title: "Date Sheet for 1st Periodic Test (Session 2026–27)" },
];

export const Route = createFileRoute("/date-sheet")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/date-sheet",
    title: "Exam Date Sheet — St. Mary's School, Hisar",
    description: "Latest examination schedules for Periodic, Term and Board examinations.",
  }),
  component: () => (
    <SimplePage eyebrow="Examinations" title="Exam Date Sheet" description="Schedules for upcoming examinations." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Date Sheet" }]}>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-primary-soft text-primary text-left">
            <tr>
              <th className="px-5 py-4 font-display">Date</th>
              <th className="px-5 py-4 font-display">Title</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.title} className="border-t border-border">
                <td className="px-5 py-4 whitespace-nowrap">{i.date}</td>
                <td className="px-5 py-4">{i.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SimplePage>
  ),
});

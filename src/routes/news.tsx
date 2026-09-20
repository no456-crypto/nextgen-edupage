import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

const items = [
  { date: "30-04-2026", heading: "Date Sheet for 1st Periodic Test (Session 2026–27)", type: "Date Sheet" },
];

export const Route = createFileRoute("/news")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/news",
    title: "News & Events — St. Mary's School, Hisar",
    description: "Latest news, notices and upcoming events at St. Mary's School, Hisar.",
  }),
  component: () => (
    <SimplePage eyebrow="Latest" title="News & Events" description="Announcements, notices and upcoming events." breadcrumbs={[{ label: "Home", to: "/" }, { label: "News" }]}>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-primary-soft text-primary text-left">
            <tr>
              <th className="px-5 py-4 font-display">Date</th>
              <th className="px-5 py-4 font-display">Heading</th>
              <th className="px-5 py-4 font-display">Type</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.heading} className="border-t border-border">
                <td className="px-5 py-4 whitespace-nowrap">{i.date}</td>
                <td className="px-5 py-4">{i.heading}</td>
                <td className="px-5 py-4 text-muted-foreground">{i.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SimplePage>
  ),
});

import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

const items = [
  { date: "21-02-2026", type: "Activity Calendar", heading: "Activity Calendar" },
  { date: "21-02-2026", type: "Fee Structure", heading: "Fee Structure for Academic Session 2026–27" },
  { date: "21-11-2025", type: "Book List", heading: "Book List" },
  { date: "21-11-2025", type: "Annual Report", heading: "Annual Report (2025–26)" },
];

export const Route = createFileRoute("/downloads")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/downloads",
    title: "Downloads — St. Mary's School, Hisar",
    description: "Activity Calendar, Fee Structure, Book List and Annual Report — available for download.",
  }),
  component: () => (
    <SimplePage eyebrow="Resources" title="Downloads" description="Forms, circulars and reports." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Downloads" }]}>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-primary-soft text-primary text-left">
            <tr>
              <th className="px-5 py-4 font-display">Date</th>
              <th className="px-5 py-4 font-display">Type</th>
              <th className="px-5 py-4 font-display">Heading</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.heading} className="border-t border-border">
                <td className="px-5 py-4 whitespace-nowrap">{i.date}</td>
                <td className="px-5 py-4 text-muted-foreground">{i.type}</td>
                <td className="px-5 py-4">{i.heading}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SimplePage>
  ),
});

import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";
import { FileText, Download } from "lucide-react";

const reports = [
  { y: "2023–24", size: "4.2 MB" },
  { y: "2022–23", size: "3.8 MB" },
  { y: "2021–22", size: "3.6 MB" },
  { y: "2020–21", size: "3.1 MB" },
];

export const Route = createFileRoute("/about/annual-report")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/about/annual-report",
    title: "Annual Reports — Saint Mary's",
    description: "Annual reports of St. Mary's School, Tosham Road, Hisar \u2014 a year-by-year record of academics, activities and achievements.",
  }),
  component: () => (
    <SimplePage eyebrow="About" title="Annual Reports" description="A transparent yearly account of academics, finances, infrastructure and student life." breadcrumbs={[{ label: "About", to: "/about" }, { label: "Annual Report" }]}>
      <div className="grid sm:grid-cols-2 gap-5">
        {reports.map((r) => (
          <a key={r.y} href="#" className="flex items-center justify-between rounded-2xl border border-border bg-card p-6 hover-lift">
            <div className="flex items-center gap-4">
              <div className="h-11 w-11 rounded-lg bg-primary-soft text-primary grid place-items-center"><FileText className="h-5 w-5" /></div>
              <div>
                <div className="font-display text-lg">Annual Report {r.y}</div>
                <div className="text-xs text-muted-foreground">PDF · {r.size}</div>
              </div>
            </div>
            <Download className="h-5 w-5 text-muted-foreground" />
          </a>
        ))}
      </div>
    </SimplePage>
  ),
});

import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";
import { FileText, Download } from "lucide-react";

const lists = [
  { c: "Pre‑Nursery to UKG" }, { c: "Class I" }, { c: "Class II" }, { c: "Class III" },
  { c: "Class IV" }, { c: "Class V" }, { c: "Class VI" }, { c: "Class VII" },
  { c: "Class VIII" }, { c: "Class IX" }, { c: "Class X" }, { c: "Class XI" }, { c: "Class XII" },
];

export const Route = createFileRoute("/academics/book-list")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/academics/book-list",
    title: "Book List 2025–26 — Saint Mary's",
    description: "Class-wise book list for students of St. Mary's School, Hisar.",
  }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Book List · 2025–26" description="Class‑wise booklists for the upcoming session. Download the PDF for your child's grade." breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Book List" }]}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {lists.map((l) => (
          <a key={l.c} href="#" className="flex items-center justify-between rounded-xl border border-border bg-card p-5 hover-lift">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-primary" />
              <div>
                <div className="font-medium">{l.c}</div>
                <div className="text-xs text-muted-foreground">PDF · ~250 KB</div>
              </div>
            </div>
            <Download className="h-4 w-4 text-muted-foreground" />
          </a>
        ))}
      </div>
    </SimplePage>
  ),
});

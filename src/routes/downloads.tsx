import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/downloads")({
  head: () => ({
    meta: [
      { title: "Downloads — Saint Mary's School" },
      { name: "description", content: "Forms, circulars, syllabus, booklists and reports — ready to download." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="Resources" title="Downloads" description="Forms, circulars and reports." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Downloads" }]}>
      <Prose><p>Downloadable resources will appear here.</p></Prose>
    </SimplePage>
  ),
});

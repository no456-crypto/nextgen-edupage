import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Results — Saint Mary's School" },
      { name: "description", content: "Board and class-wise results, toppers and pass percentages." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Results" description="Board and class-wise result publications." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Results" }]}>
      <Prose><p>Latest results will be published here after release.</p></Prose>
    </SimplePage>
  ),
});

import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Saint Mary's School" },
      { name: "description", content: "Photo gallery from campus life, events, sports and cultural programs at Saint Mary's." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="Campus" title="Gallery" description="Glimpses of life at Saint Mary's." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]}>
      <Prose><p>Our photo gallery is being updated. Please check back soon.</p></Prose>
    </SimplePage>
  ),
});

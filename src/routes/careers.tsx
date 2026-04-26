import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Saint Mary's School" },
      { name: "description", content: "Join the Saint Mary's faculty and staff team. Current openings and how to apply." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="Work With Us" title="Careers" description="Open positions and how to apply." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]}>
      <Prose><p>Current openings will be listed here.</p></Prose>
    </SimplePage>
  ),
});

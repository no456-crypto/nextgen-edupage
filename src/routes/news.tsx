import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Events — Saint Mary's School" },
      { name: "description", content: "Latest news, notices, and upcoming events at Saint Mary's School." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="Latest" title="News & Events" description="Announcements, notices and upcoming events." breadcrumbs={[{ label: "Home", to: "/" }, { label: "News" }]}>
      <Prose><p>News and event updates will appear here.</p></Prose>
    </SimplePage>
  ),
});

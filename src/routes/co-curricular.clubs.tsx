import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/co-curricular/clubs")({
  head: () => ({
    meta: [
      { title: "Clubs & Societies — Saint Mary's School" },
      { name: "description", content: "Student clubs and societies at Saint Mary's: arts, robotics, debate, music and more." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="Co‑Curricular" title="Clubs & Societies" description="Pursue your passion beyond the classroom." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Co‑Curricular" }, { label: "Clubs" }]}>
      <Prose><p>Information about our clubs and societies will appear here.</p></Prose>
    </SimplePage>
  ),
});

import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/environment")({
  head: () => ({ meta: [{ title: "Learning Environment — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Learning Environment" description="Physical spaces, digital tools and classroom culture — designed together." breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Environment" }]}>
      <Prose>
        <h2>Classroom design</h2>
        <p>Every classroom seats no more than 28 children. Tables are arranged for collaboration, walls hold work‑in‑progress, and natural light pours in through floor‑to‑ceiling windows. We refuse the long row of desks staring at a board.</p>
        <h2>Digital fluency without distraction</h2>
        <p>Each child from Class VI uses a school‑managed Chromebook. Younger learners share tablets in dedicated stations. Phones stay in lockers; conversation stays in the room.</p>
        <h2>Outdoor learning</h2>
        <p>A working organic garden, a butterfly park and three open‑air pavilions are timetabled, not optional. Science, art and language lessons regularly leave the building.</p>
      </Prose>
    </SimplePage>
  ),
});

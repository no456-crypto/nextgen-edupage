import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Stat, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/excellence")({
  head: () => ({ meta: [{ title: "Academic Excellence — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="About" title="Academic Excellence" description="Numbers tell only part of the story — but they tell it consistently." breadcrumbs={[{ label: "About", to: "/about" }, { label: "Academic Excellence" }]}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Stat v="100%" l="Class XII pass rate (5 years)" />
        <Stat v="31" l="Distinctions in 2024 boards" />
        <Stat v="92.4%" l="Average XII aggregate" />
        <Stat v="97%" l="Students placed in top‑200 colleges" />
      </div>
      <div className="mt-12">
        <Prose>
          <h2>What we measure</h2>
          <p>We track outcomes that go beyond exam marks: depth of subject understanding, growth from baseline, breadth of co‑curricular engagement, and post‑school destinations. Every term we publish a transparent dashboard to parents.</p>
          <h2>Recent highlights</h2>
          <ul>
            <li>National Science Olympiad — 4 state ranks (2024)</li>
            <li>CBSE National Football Tournament — Quarter‑finalists (2024)</li>
            <li>16 students offered seats at IITs, NITs and AIIMS in the past two years</li>
            <li>Debating circuit — Best School Trophy at the Doon Open, 2023</li>
          </ul>
        </Prose>
      </div>
    </SimplePage>
  ),
});

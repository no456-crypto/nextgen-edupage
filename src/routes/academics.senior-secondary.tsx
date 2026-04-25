import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/senior-secondary")({
  head: () => ({ meta: [{ title: "Senior Secondary (XI–XII) — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Senior Secondary · Classes XI & XII" breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Senior Secondary" }]}>
      <ProseLayout sidebar={<CalloutCard title="Streams & combinations" items={["Science (PCM, PCB, PCMB)", "Commerce (with/without Maths)", "Humanities (with Economics, Psychology, Pol. Science)", "Optional 5th: CS, PE, Fine Art, Music"]} />}>
        <Prose>
          <p>Class XI marks a shift — students begin to be treated as young adults preparing for university. Lectures give way to seminars; teachers give way to mentors.</p>
          <h2>Beyond the syllabus</h2>
          <p>Every Senior School student undertakes an independent research paper in their final year, and presents it at our annual Senior Symposium. Past topics have ranged from the chemistry of monsoon soil to the politics of Bollywood from 1990 to 2020.</p>
          <h2>University guidance</h2>
          <p>Dedicated counsellors work with each student from the start of Class XI through SAT/ACT prep, IIT‑JEE/NEET coaching tie‑ups, and applications to UK, US, Canadian, Australian and Singaporean universities.</p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

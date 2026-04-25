import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/secondary")({
  head: () => ({ meta: [{ title: "Secondary (VI–X) — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Secondary Section · Classes VI to X" breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Secondary" }]}>
      <ProseLayout sidebar={<CalloutCard title="Languages offered" items={["English (compulsory)", "Hindi", "Sanskrit", "French", "German (Class IX onward)"]} />}>
        <Prose>
          <p>Secondary school is when learners begin to think like specialists — physicists, historians, writers — without losing the breadth of their education. Our timetable protects depth in every discipline.</p>
          <h2>Curriculum</h2>
          <p>CBSE syllabus (NCERT textbooks), enriched with departmental project work in every subject. Class X students sit the CBSE All India Secondary School Examination.</p>
          <h2>Lab time</h2>
          <p>Every Science subject has a minimum of one lab period per week from Class VI. Mathematics moves into the Maths Lab fortnightly. Computer Science is hands‑on from day one.</p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

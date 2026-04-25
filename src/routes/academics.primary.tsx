import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/primary")({
  head: () => ({ meta: [{ title: "Primary Section (I–V) — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Primary Section · Classes I to V" breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Primary" }]}>
      <ProseLayout sidebar={<CalloutCard title="Subjects" items={["English", "Hindi", "Mathematics", "Environmental Studies", "Computer Awareness", "Art & Craft", "Music", "Physical Education", "Value Education"]} />}>
        <Prose>
          <p>The Primary years at Saint Mary's are organised around three priorities: confident literacy, joyful numeracy, and a love of school. We use a blend of CBSE syllabi with elements of Reggio‑inspired project work.</p>
          <h2>A typical day</h2>
          <p>Every morning begins with a 20‑minute "circle" — a chance to share, listen and set intentions. Lessons run in 40‑minute blocks; each day includes movement, music or art; lunch is eaten together with the class teacher.</p>
          <h2>Assessment</h2>
          <p>We use descriptive narrative reports, supplemented by termly portfolios. Numerical grades begin only in Class IV, gently.</p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

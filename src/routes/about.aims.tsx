import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/aims")({
  head: () => ({ meta: [{ title: "Aims of Education — Saint Mary's" }, { name: "description", content: "The seven aims that shape our curriculum and culture." }] }),
  component: () => (
    <SimplePage eyebrow="About" title="Aims of Education" breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Aims" }]}>
      <Prose>
        <p>Seven aims, agreed by our faculty and re‑examined every five years, shape what we teach and how we teach it.</p>
        <ol>
          <li><strong>Intellectual depth.</strong> To cultivate disciplined thinking across the sciences, humanities and the arts.</li>
          <li><strong>Creative expression.</strong> To give every learner fluency in at least one creative or performing art.</li>
          <li><strong>Physical wellbeing.</strong> To build lifelong habits of fitness, sport and outdoor adventure.</li>
          <li><strong>Emotional intelligence.</strong> To help children name, understand and care for their inner lives.</li>
          <li><strong>Ethical grounding.</strong> To form a personal moral compass through reflection, dialogue and example.</li>
          <li><strong>Civic responsibility.</strong> To engage with the community beyond school gates through service learning.</li>
          <li><strong>Joyful curiosity.</strong> To preserve, in every learner, the wonder they arrived with.</li>
        </ol>
      </Prose>
    </SimplePage>
  ),
});

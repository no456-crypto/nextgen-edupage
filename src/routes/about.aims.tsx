import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/aims")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/about/aims",
    title: "Aims & Objectives — St. Mary's School, Hisar",
    description: "Our aims — holistic, harmonious development of every child.",
  }),
  component: () => (
    <SimplePage eyebrow="About" title="Aims & Objectives" breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Aims" }]}>
      <Prose>
        <p>
          The primary aim of St. Mary's School is to develop a child <strong>harmoniously and holistically</strong> by
          emphasizing on his/her physical, cognitive, emotional, aesthetic, social and spiritual needs.
        </p>
        <p>
          The school focuses on the attainment of full potential of every child in all areas of activity. It also lays
          emphasis on total personality development, conceptual ability and skill development through its own
          exclusively developed and structured curriculum.
        </p>
        <p>
          Every child will get the freedom and space for individual expression and growth to become a{" "}
          <strong>self-reliant, self-motivated and confident</strong> human being.
        </p>
        <h2>Our six developmental focus areas</h2>
        <ol>
          <li><strong>Physical</strong> — fitness, sports and active habits for life.</li>
          <li><strong>Cognitive</strong> — disciplined thinking across sciences, humanities and arts.</li>
          <li><strong>Emotional</strong> — naming, understanding and caring for the inner life.</li>
          <li><strong>Aesthetic</strong> — fluency in at least one creative or performing art.</li>
          <li><strong>Social</strong> — collaboration, empathy and civic responsibility.</li>
          <li><strong>Spiritual</strong> — a personal moral compass formed through reflection and example.</li>
        </ol>
      </Prose>
    </SimplePage>
  ),
});

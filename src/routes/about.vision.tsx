import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/vision")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/about/vision",
    title: "Vision & Mission — St. Mary's School, Hisar",
    description: "Our vision and mission — a Centre of Excellence rooted in holistic, inclusive education.",
  }),
  component: () => (
    <SimplePage
      eyebrow="About"
      title="Vision & Mission"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Vision & Mission" }]}
    >
      <ProseLayout
        sidebar={<CalloutCard title="Guided By" items={["CBSE learner profile", "National Education Policy (NEP)", "Holistic & inclusive pedagogy", "Strong value system"]} />}
      >
        <Prose>
          <h2>Our Vision</h2>
          <p>To be a <strong>'Centre of Excellence'</strong> prioritising the well-being of students along with academic achievement and upholding traditional values.</p>
          <h2>Our Mission</h2>
          <p>To provide a holistic and inclusive education that fosters academic excellence, character development and social responsibility.</p>
          <h2>What this looks like in practice</h2>
          <ul>
            <li>Every child is known by name and supported as an individual learner.</li>
            <li>Academics, the arts, sport and service share the timetable — none crowds out the others.</li>
            <li>Teachers are encouraged to keep growing through ongoing professional development.</li>
            <li>Parents are partners; the home–school relationship is treated as essential.</li>
          </ul>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

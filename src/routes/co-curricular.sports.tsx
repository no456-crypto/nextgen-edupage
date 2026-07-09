import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

const sports = [
  "Aerobics", "Athletics", "Badminton", "Basketball", "Camping", "Cricket",
  "Football", "Judo", "Skating", "Trekking", "Table Tennis", "Volleyball",
];

export const Route = createFileRoute("/co-curricular/sports")({
  head: () => ({
    meta: [
      { title: "Sports · Co-Curricular · St. Mary's, Hisar" },
      { name: "description", content: "World-class sports facilities and coaching at St. Mary's — from cricket, football and hockey to badminton, basketball, judo and more." },
      { property: "og:title", content: "Sports · St. Mary's, Hisar" },
      { property: "og:description", content: "World-class facilities and coaching across a vast range of sports." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Co-Curricular"
      title="Sports"
      description="World-class facilities. Expert coaches. Every child on the field."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Co-Curricular", to: "/co-curricular/clubs" }, { label: "Sports" }]}
    >
      <Prose>
        <p>
          St. Mary's offers opportunities for a vast range of sports through world-class facilities — a beautifully
          maintained field for football, cricket and hockey; tennis, badminton and basketball courts; an indoor fitness
          and sports stadium; two multipurpose Sports Halls, two dance studios and a Handball alley.
        </p>
        <p>
          All sports are supported by excellent coaches, many of whom have represented their state or country. The
          Physical Education &amp; Sports Department believes that the unique learning opportunities of physical
          education should allow students to build knowledge, skills, positive attitude and personality.
        </p>
      </Prose>
      <div className="mt-6 flex flex-wrap gap-2">
        {sports.map((s) => (
          <span key={s} className="rounded-full border border-border bg-card px-4 py-1.5 text-xs">{s}</span>
        ))}
      </div>
    </SimplePage>
  ),
});

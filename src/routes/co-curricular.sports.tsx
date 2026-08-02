import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";
import ph1 from "@/assets/gallery/harsita.jpeg_.asset.json";
import ph2 from "@/assets/gallery/harshita1.jpeg_.asset.json";
import ph3 from "@/assets/gallery/smshr1.jpg_.asset.json";
import ph4 from "@/assets/gallery/BH3A6944.jpg.asset.json";
import ph5 from "@/assets/gallery/game4_11252025122524.jpg.asset.json";
import ph6 from "@/assets/gallery/game7_11252025122159.jpg.asset.json";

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
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <figure key="0" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph1.url} alt="Representing India on the world stage" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Representing India on the world stage</figcaption>
        </figure>
        <figure key="1" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph2.url} alt="U17 World Wrestling Championship podium" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">U17 World Wrestling Championship podium</figcaption>
        </figure>
        <figure key="2" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph3.url} alt="Athletics achievement recognition" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Athletics achievement recognition</figcaption>
        </figure>
        <figure key="3" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph4.url} alt="Students playing basketball in the school courtyard" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Basketball practice in the school courtyard</figcaption>
        </figure>
        <figure key="4" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph5.url} alt="Sahodaya Inter School Basketball Championship team with trophy" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Sahodaya Inter-School Basketball Championship — U-17 Girls</figcaption>
        </figure>
        <figure key="5" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph6.url} alt="Girls basketball team celebrating with the championship trophy" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Champions — celebrating the winning moment</figcaption>
        </figure>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {sports.map((s) => (
          <span key={s} className="rounded-full border border-border bg-card px-4 py-1.5 text-xs">{s}</span>
        ))}
      </div>
    </SimplePage>
  ),
});

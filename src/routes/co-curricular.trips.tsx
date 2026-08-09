import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";
import { campPhotos } from "@/lib/camp-photos";

import ph1 from "@/assets/gallery/120.jpg_.asset.json";
import ph2 from "@/assets/gallery/122.jpg.asset.json";

export const Route = createFileRoute("/co-curricular/trips")({
  head: () => ({
    meta: [
      { title: "Trips & Excursions · Co-Curricular · St. Mary's, Hisar" },
      { name: "description", content: "Educational trips and excursions at St. Mary's expand student horizons and give them practical learning beyond textbooks." },
      { property: "og:title", content: "Trips & Excursions · St. Mary's, Hisar" },
      { property: "og:description", content: "Learning beyond the textbook — meticulously planned educational trips." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Co-Curricular"
      title="Trips & Excursions"
      description="Learning beyond the textbook."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Co-Curricular", to: "/co-curricular/clubs" }, { label: "Trips & Excursions" }]}
    >
      <Prose>
        <p>
          There is a proverb that goes, "I hear and I forget; I see and I remember; I do and I comprehend" and it
          refers to the idea that seeing something being done at a certain location helps students remember it better.
          Excursions are an important part of school education. Travelling expands horizons and school life is
          incomplete without the fun of educational Tours and Excursions. St Mary's discreetly organises educational
          trips to strategically and historically important places and facilitates for students to reach out for
          information beyond the textbooks. These trips give exciting educational experience which is deeper than the
          regular School environment affords. Every year, excursions are meticulously planned to add fun and enthusiasm
          which give the students an opportunity to have a break from their hectic daily schedule.
        </p>
      </Prose>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <figure key="0" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph1.url} alt="Heritage village educational trip" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Heritage village educational trip</figcaption>
        </figure>
        <figure key="1" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph2.url} alt="Students enjoying a toy train ride during a school excursion" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Fun on the ride during a school excursion</figcaption>
        </figure>
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">Adventure Camp</h2>
      <p className="mt-2 max-w-3xl text-sm text-foreground/70">
        Our residential Adventure Camp puts students outdoors — obstacle courses, rope activities, trails and team
        challenges that build confidence, resilience and friendship far beyond the classroom.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {campPhotos.map((p, i) => (
          <figure key={i} className="group overflow-hidden rounded-2xl border border-border bg-card">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <figcaption className="p-3 text-xs text-foreground/70">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </SimplePage>
  ),
});


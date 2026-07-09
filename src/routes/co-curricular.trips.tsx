import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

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
    </SimplePage>
  ),
});

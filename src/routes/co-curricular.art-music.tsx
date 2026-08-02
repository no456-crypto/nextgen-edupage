import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";
import ph1 from "@/assets/gallery/2024-1.jpg_.asset.json";
import ph2 from "@/assets/gallery/2024-2.jpg_.asset.json";
import ph3 from "@/assets/gallery/2024-3.jpg_.asset.json";
import ph4 from "@/assets/gallery/BH3A6994.jpg.asset.json";
import ph5 from "@/assets/gallery/BH3A6995.jpg.asset.json";
import ph6 from "@/assets/gallery/2024-4.jpg.asset.json";
import ph7 from "@/assets/gallery/2024-3-3.jpg.asset.json";
import ph8 from "@/assets/gallery/2024-2-3.jpg.asset.json";

export const Route = createFileRoute("/co-curricular/art-music")({
  head: () => ({
    meta: [
      { title: "Art & Music · Co-Curricular · St. Mary's, Hisar" },
      { name: "description", content: "Art and music education at St. Mary's — nurturing creativity through collaborative learning, singing, acting, dance and creative arts." },
      { property: "og:title", content: "Art & Music · St. Mary's, Hisar" },
      { property: "og:description", content: "Nurturing creativity through collaborative art, music and dance." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Co-Curricular"
      title="Art & Music"
      description="Where creativity meets expression."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Co-Curricular", to: "/co-curricular/clubs" }, { label: "Art & Music" }]}
    >
      <Prose>
        <p>
          Art and music are integral to find a child prodigy. The essence of art education involves active
          collaborative learning, music, singing, acting, creative art, dance and other art forms which allow students
          to grow actively, explore innovative thoughts and capabilities with their classmates.
        </p>
        <p>
          Such activities encourage students to explore how to build a similar image, what resources they may acquire
          and how to use their skills. Art and music are believed to stimulate the creative part of the brain and help
          shape a person's growth.
        </p>
      </Prose>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <figure key="0" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph1.url} alt="Folk dance performance on Annual Day" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Folk dance performance on Annual Day</figcaption>
        </figure>
        <figure key="1" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph2.url} alt="Young performers in traditional costume" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Young performers in traditional costume</figcaption>
        </figure>
        <figure key="2" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph3.url} alt="Group cultural performance" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Group cultural performance</figcaption>
        </figure>
        <figure key="3" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph4.url} alt="Student playing the keyboard in the school music room" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Keyboard practice in the music room</figcaption>
        </figure>
        <figure key="4" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph5.url} alt="Senior student playing the harmonium" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Learning the harmonium</figcaption>
        </figure>
        <figure key="5" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph6.url} alt="Students in colourful traditional costume performing a folk dance" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Rajasthani folk dance on Annual Day</figcaption>
        </figure>
        <figure key="6" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph7.url} alt="Large group of students performing a Punjabi folk dance on stage" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Giddha performance by junior students</figcaption>
        </figure>
        <figure key="7" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph8.url} alt="Young performers with red turbans on stage" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Bhangra performance in traditional attire</figcaption>
        </figure>
      </div>
    </SimplePage>
  ),
});

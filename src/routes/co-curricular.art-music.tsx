import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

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
    </SimplePage>
  ),
});

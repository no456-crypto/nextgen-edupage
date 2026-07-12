import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";

import img1 from "@/assets/gallery/2024-1.jpg_.asset.json";
import img2 from "@/assets/gallery/2024-2.jpg_.asset.json";
import img3 from "@/assets/gallery/2024-3.jpg_.asset.json";
import img4 from "@/assets/gallery/205_DSC0135.jfif_.asset.json";
import img5 from "@/assets/gallery/harshita1.jpeg_.asset.json";
import img6 from "@/assets/gallery/harsita.jpeg_.asset.json";
import img7 from "@/assets/gallery/120.jpg_.asset.json";
import img8 from "@/assets/gallery/105.jpg_.asset.json";
import img9 from "@/assets/gallery/104.jpg_.asset.json";
import img10 from "@/assets/gallery/smshr1.jpg_.asset.json";

const photos = [
  { src: img1.url, caption: "Annual Day — Cultural Performance" },
  { src: img2.url, caption: "Cultural Program on Stage" },
  { src: img3.url, caption: "Traditional Dance Performance" },
  { src: img4.url, caption: "Independence Day March Past" },
  { src: img5.url, caption: "Harshita — U17 World Wrestling Championship" },
  { src: img6.url, caption: "Proud Moment — Representing India" },
  { src: img7.url, caption: "Heritage Village Educational Trip" },
  { src: img8.url, caption: "Morning Assembly" },
  { src: img9.url, caption: "Annual School Function" },
  { src: img10.url, caption: "Sports Achievement Recognition" },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Saint Mary's School" },
      { name: "description", content: "Photo gallery from campus life, events, sports and cultural programs at Saint Mary's School, Hisar." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Campus"
      title="Gallery"
      description="Glimpses of life at Saint Mary's — cultural events, sports, assemblies and more."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, i) => (
          <figure key={i} className="group rounded-2xl overflow-hidden border border-border bg-card hover-lift">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <figcaption className="p-4 text-sm text-foreground/80">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </SimplePage>
  ),
});

import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";
import { campPhotos } from "@/lib/camp-photos";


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
import img11 from "@/assets/gallery/122.jpg.asset.json";
import img12 from "@/assets/gallery/BH3A6995.jpg.asset.json";
import img13 from "@/assets/gallery/BH3A6994.jpg.asset.json";
import img14 from "@/assets/gallery/BH3A6944.jpg.asset.json";
import img15 from "@/assets/gallery/BH3A6907.jpg.asset.json";
import img16 from "@/assets/gallery/game4_11252025122524.jpg.asset.json";
import img17 from "@/assets/gallery/game7_11252025122159.jpg.asset.json";
import img18 from "@/assets/gallery/2024-4.jpg.asset.json";
import img19 from "@/assets/gallery/2024-3-3.jpg.asset.json";
import img20 from "@/assets/gallery/2024-2-3.jpg.asset.json";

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
  { src: img11.url, caption: "Excursion Fun — Ride Time" },
  { src: img12.url, caption: "Harmonium Practice — Music Room" },
  { src: img13.url, caption: "Keyboard Lesson — Music Room" },
  { src: img14.url, caption: "Basketball in the School Courtyard" },
  { src: img15.url, caption: "Senior Students in the Academic Block" },
  { src: img16.url, caption: "Sahodaya Inter-School Basketball Championship" },
  { src: img17.url, caption: "Champions — U-17 Girls Basketball" },
  { src: img18.url, caption: "Rajasthani Folk Dance — Annual Day" },
  { src: img19.url, caption: "Giddha Performance by Junior Students" },
  { src: img20.url, caption: "Bhangra Performance in Traditional Attire" },
  ...campPhotos,
];


export const Route = createFileRoute("/gallery")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/gallery",
    title: "Gallery — Saint Mary's School",
    description: "Photo gallery from campus life, events, sports and cultural programs at Saint Mary's School, Hisar.",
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

import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, GridList } from "@/components/site/SimplePage";

const members = [
  { name: "Mr. Anil Taneja", role: "Chairperson" },
  { name: "Mr. Sahil Goyal", role: "Vice-Chairperson" },
  { name: "Mrs. Shailly Mehta", role: "Secretary · Principal" },
  { name: "Mr. Mahender Ram", role: "Educationist" },
  { name: "Mrs. Nishi Bhatnagar", role: "Educationist" },
  { name: "Mrs. Neeru Bhatia", role: "Educationist" },
  { name: "Mrs. Minakshi Chikara", role: "Educationist" },
  { name: "Mrs. Sunita Behal", role: "Educationist" },
  { name: "Mrs. Aparna Raizada", role: "Educationist" },
  { name: "Mrs. Manita Yadav", role: "Teacher Representative" },
  { name: "Mrs. Vandana Hasija", role: "Teacher Representative" },
  { name: "Mr. Peeyush Jain", role: "Businessman" },
  { name: "Mr. Pramod Mittal", role: "Parent Member" },
  { name: "Mr. Siddharth Siwach", role: "Parent Member" },
  { name: "Mrs. Monika", role: "Parent Member" },
  { name: "Mrs. Rajvalli", role: "Parent Member" },
];

export const Route = createFileRoute("/about/management")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/about/management",
    title: "School Management Committee — St. Mary's School, Hisar",
    description: "The School Management Committee of St. Mary's School, Tosham Road, Hisar.",
  }),
  component: () => (
    <SimplePage eyebrow="About" title="School Management Committee" description="Our SMC brings together educators, parents and community members committed to the long-term flourishing of the school." breadcrumbs={[{ label: "About", to: "/about" }, { label: "Management" }]}>
      <GridList
        items={members}
        cols={3}
        render={(m) => (
          <div key={m.name + m.role} className="rounded-2xl border border-border bg-card p-6">
            <div className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center font-display text-base">
              {m.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s+/, "").split(" ").slice(0, 2).map((n) => n[0]).join("")}
            </div>
            <div className="mt-4 font-display text-lg">{m.name}</div>
            <div className="text-sm text-muted-foreground">{m.role}</div>
          </div>
        )}
      />
    </SimplePage>
  ),
});

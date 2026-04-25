import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, GridList } from "@/components/site/SimplePage";

const members = [
  { name: "Mr. Rajeev Mehta", role: "Chairman" },
  { name: "Mrs. Kavita Mehta", role: "Director, Academics" },
  { name: "Mr. Arvind Mehta", role: "Director, Operations" },
  { name: "Dr. Anjali Sharma", role: "Principal" },
  { name: "Mr. Sanjay Verma", role: "Vice Principal (Senior School)" },
  { name: "Mrs. Ritu Khanna", role: "Vice Principal (Junior School)" },
  { name: "Dr. P. Krishnamurthy", role: "Academic Advisor" },
  { name: "CA Neha Goyal", role: "Honorary Treasurer" },
  { name: "Mr. Vikram Singh", role: "Parent Representative" },
];

export const Route = createFileRoute("/about/management")({
  head: () => ({ meta: [{ title: "School Management — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="About" title="School Management Committee" description="Our governing body brings together educators, parents and professionals committed to the long‑term flourishing of the school." breadcrumbs={[{ label: "About", to: "/about" }, { label: "Management" }]}>
      <GridList
        items={members}
        cols={3}
        render={(m) => (
          <div key={m.name} className="rounded-2xl border border-border bg-card p-6">
            <div className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center font-display text-base">
              {m.name.split(" ").slice(-2).map((n) => n[0]).join("")}
            </div>
            <div className="mt-4 font-display text-lg">{m.name}</div>
            <div className="text-sm text-muted-foreground">{m.role}</div>
          </div>
        )}
      />
    </SimplePage>
  ),
});

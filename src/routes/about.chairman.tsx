import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, PersonCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/chairman")({
  head: () => ({ meta: [{ title: "Chairman's Message — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Leadership" title="Chairman's Message" breadcrumbs={[{ label: "About", to: "/about" }, { label: "Chairman" }]}>
      <PersonCard
        name="Mr. Rajeev Mehta"
        role="Chairman, Board of Governors"
        initials="RM"
        color="gold"
        message={`Dear parents and friends,

When my parents founded this school in 1998, they had a single hope — that it would feel less like an institution and more like a community. Three decades later, walking the corridors of Saint Mary's still feels exactly that way to me.

We measure ourselves not by the number of board toppers we produce — though we are proud of them — but by the kind of human beings who walk out of our gates at age eighteen. Are they kind? Are they curious? Are they capable of standing alone when it matters?

We invite you to come and see for yourself.`}
      />
    </SimplePage>
  ),
});

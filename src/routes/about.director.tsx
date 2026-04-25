import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, PersonCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/director")({
  head: () => ({ meta: [{ title: "Director's Message — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Leadership" title="Director's Message" breadcrumbs={[{ label: "About", to: "/about" }, { label: "Directors" }]}>
      <div className="grid lg:grid-cols-2 gap-6">
        <PersonCard
          name="Mrs. Kavita Mehta"
          role="Director, Academics"
          initials="KM"
          message={`A school is a living organism. Curriculum, calendar, classrooms — these are only its bones. Its soul is the relationship between the child and the teacher who chooses, every morning, to meet that child where they are.

Our work as directors is to protect that sacred relationship from everything that can crowd it out.`}
        />
        <PersonCard
          name="Mr. Arvind Mehta"
          role="Director, Operations"
          initials="AM"
          color="gold"
          message={`Operational excellence is not glamorous, but it is what makes great teaching possible. Buses that arrive on time. Labs that are stocked. Classrooms that are warm in winter and cool in summer.

We promise to keep doing the unglamorous work, so our teachers can do the work that changes lives.`}
        />
      </div>
    </SimplePage>
  ),
});

import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, PersonCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/principal")({
  head: () => ({ meta: [{ title: "Principal's Message — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Leadership" title="Principal's Message" breadcrumbs={[{ label: "About", to: "/about" }, { label: "Principal" }]}>
      <PersonCard
        name="Dr. Anjali Sharma"
        role="Principal · Ph.D. (Education), University of Delhi"
        initials="AS"
        message={`Dear parents,

You are about to entrust us with the most precious thing you have. We do not take that lightly.

A school can do many things — teach equations, coach a tennis serve, stage a play. But the one thing it must do, above all else, is help your child believe that their life is worth taking seriously. That their mind matters. That their voice matters. That their joy matters.

This is what we promise to do, in every class, every assembly, every conversation in the corridor.

Education is not the filling of a pail, but the lighting of a fire. At Saint Mary's, we tend that fire — patiently, joyfully — every single day.

With warmth,
Dr. Anjali Sharma`}
      />
    </SimplePage>
  ),
});

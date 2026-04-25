import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/counselling")({
  head: () => ({ meta: [{ title: "Guidance & Counselling — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Guidance & Counselling" description="Three full‑time counsellors and a culture that takes wellbeing as seriously as algebra." breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Counselling" }]}>
      <Prose>
        <h2>Pastoral care</h2>
        <p>Every student has a homeroom mentor who knows them by name and meets their parents at least twice a year. Mentors are the first port of call for anything that matters.</p>
        <h2>Counselling services</h2>
        <p>Our three counsellors — two clinical psychologists and a careers specialist — see students by self‑referral, parent referral or teacher referral. Sessions are confidential.</p>
        <h2>Careers programme</h2>
        <p>A structured four‑year careers curriculum begins in Class IX with interest profiling, continues with industry visits and alumni panels, and culminates in personalised university and career plans.</p>
      </Prose>
    </SimplePage>
  ),
});

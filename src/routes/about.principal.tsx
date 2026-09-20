import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, PersonCard } from "@/components/site/SimplePage";
import principalPhoto from "@/assets/principal.jpeg.asset.json";

export const Route = createFileRoute("/about/principal")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/about/principal",
    title: "Principal's Message — St. Mary's School, Hisar",
    description: "Message from Principal Shaily Mehta of St. Mary's School, Tosham Road, Hisar.",
  }),
  component: () => (
    <SimplePage eyebrow="Leadership" title="Principal's Message" breadcrumbs={[{ label: "About", to: "/about" }, { label: "Principal" }]}>
      <PersonCard
        name="Mrs. Shailly Mehta"
        role="Principal · M.Sc., B.Ed."
        initials="SM"
        color="gold"
        photo={principalPhoto.url}
        message={`The learning of a child involves and revolves around an effective partnership between home and school. The information on this website will give you the answer to many of your questions. We also know that learning is social and in this context, we encourage you to come and speak to us in person for a more detailed perspective.

We value regular contact with parents/guardians and regard the home-school partnership as an essential part of the education process. We are always looking for new ways to involve parents in the smooth running of the school and are always open to refreshing views and suggestions which can add more value to the students of our school.

We believe in upholding high standards with an absolute commitment to strive, to understand and improve the educational process, using team strategies while wholly centering on student achievement.

I look forward to building this school an ideal one where the parents are welcome, students are engaged in meaningful activities and the staff members are valued and appreciated for their efforts. I hope this website will assist in enhancing the school culture furthering the school's growth and evolution enabling it to interface with the networked world for efficiency and effectiveness.

Sincerely,
Mrs. Shailly Mehta`}
      />
    </SimplePage>
  ),
});

import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, PersonCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/chairman")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/about/chairman",
    title: "Chairman's Message — St. Mary's School, Hisar",
    description: "Message from the Chairman of St. Mary's School, Hisar, on the school's vision for every child.",
  }),
  component: () => (
    <SimplePage eyebrow="Leadership" title="Chairman's Message" breadcrumbs={[{ label: "About", to: "/about" }, { label: "Chairman" }]}>
      <PersonCard
        name="Mr. Shyam Sunder Goyal"
        role="Chairman"
        initials="SG"
        color="gold"
        message={`Welcome to St. Mary's School website. Today, the role of a school is not only to pursue academic excellence but also to motivate and empower its students to be lifelong learners, critical thinkers and productive members of an ever-changing global society.

We strive to provide our students with an atmosphere for multifaceted development where every child is encouraged to channelize his/her potential in the pursuit of excellence. The primary focus is on the student and every child is involved actively in the learning process. We provide our students with the rich language environment that supports the development of critical and divergent thinkers who are able to work collaboratively with others.

We groom them to face challenges of tomorrow and encourage them to be socially conscious. We believe in the education by which character is formed, strength of mind is increased, the intellect is expanded and by which one can stand on his/her own feet.

Our team of dedicated and highly educated faculty strive to widen the students' horizon of learning as well as to ensure that the NEP goals are accomplished. We are constantly improving our teaching methodology so that it turns learning into a combination of classroom learning, research and a spirit for scientific discovery.

"Education is not preparation for life; Education is life itself." If this sounds like the kind of environment that would suit you, I urge you to read more. Please feel free to visit us, confer with any of our learning community and I am confident you will join us in our journey.`}
      />
    </SimplePage>
  ),
});

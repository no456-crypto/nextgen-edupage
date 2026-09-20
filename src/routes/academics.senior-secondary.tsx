import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/senior-secondary")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/academics/senior-secondary",
    title: "Senior Secondary (XI–XII) — St. Mary's School, Hisar",
    description: "Senior secondary, Classes XI and XII, at St. Mary's School, Hisar \u2014 Science, Commerce and Humanities streams.",
  }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Senior Secondary · Classes XI & XII" breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Senior Secondary" }]}>
      <ProseLayout sidebar={<CalloutCard title="Streams Offered" items={["Science — Medical (PCB)", "Science — Non-Medical (PCM)", "Commerce (with/without Maths)", "Humanities / Arts"]} to="/admissions/procedure" ctaLabel="Admission steps" />}>
        <Prose>
          <p>
            Classes XI and XII are categorised as senior secondary education at St. Mary's School. After Class X the
            school offers three main streams:
          </p>
          <ul>
            <li><strong>Science</strong> — Medical (PCB) and Non-Medical (PCM)</li>
            <li><strong>Commerce</strong> — with or without Mathematics</li>
            <li><strong>Humanities / Arts</strong></li>
          </ul>
          <h2>Admission to Class XI</h2>
          <p>
            Admission to Class XI is given on the basis of previous performance of the student. If the candidate is not
            already a St. Mary's student, there will be a written test. Detailed information can be obtained from the
            school office.
          </p>
          <h2>A more independent learner</h2>
          <p>
            Class XI marks a shift — students begin to be treated as young adults preparing for university. The
            pedagogy is interactive and facilitative; classroom learning is paired with Project Based Learning, Field
            Visits, Debates, Declamations, Symposiums, Panel Discussions and Guest Lectures.
          </p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

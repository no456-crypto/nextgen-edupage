import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, ProseLayout, Prose, CalloutCard, Stat } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/")({
  head: () => ({
    meta: [
      { title: "About Us — St. Aurelia International School" },
      { name: "description", content: "Founded in 1998, St. Aurelia is a CBSE co‑educational school in Hisar known for academic excellence, inclusive culture and character formation." },
      { property: "og:title", content: "About St. Aurelia International School" },
      { property: "og:description", content: "Our story, philosophy, and the people who make St. Aurelia." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="About"
      title="A school built on heart, rigour and imagination."
      description="Founded in 1998 by educators who believed schools should feel like homes, St. Aurelia has grown into one of Hisar's most respected institutions — without losing the warmth that defined its first year."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
    >
      <ProseLayout
        sidebar={
          <>
            <div className="grid grid-cols-2 gap-4">
              <Stat v="1998" l="Established" />
              <Stat v="22" l="Acres campus" />
              <Stat v="2,400" l="Students" />
              <Stat v="180+" l="Faculty" />
            </div>
            <CalloutCard
              title="Quick Links"
              items={["Vision & Mission", "Aims of education", "Messages from leadership", "Annual Report 2023–24"]}
              to="/about/vision"
              ctaLabel="Read our vision"
            />
          </>
        }
      >
        <Prose>
          <p>St. Aurelia International School began with 87 students in three rented rooms on Civil Lines Road. Twenty‑seven years later, we welcome more than 2,400 students across Pre‑Nursery to Class XII on a 22‑acre purpose‑built campus.</p>
          <h2>What hasn't changed</h2>
          <p>Our founders insisted on three things from day one: that every child should be known by name, that the arts and sciences belong on the same timetable, and that learning should feel like joy. Every classroom you visit today is still measured against those three commitments.</p>
          <h2>Affiliations & Recognition</h2>
          <ul>
            <li>Affiliated to the Central Board of Secondary Education (CBSE), New Delhi — Affiliation No. 530XXXX</li>
            <li>Recognised by the Directorate of Education, Government of Haryana</li>
            <li>Member, National Progressive Schools' Conference (NPSC)</li>
            <li>Top 10 Co‑educational Day School in Haryana — EducationWorld India School Rankings, 2024</li>
          </ul>
          <h2>Our campus</h2>
          <p>Set on 22 acres in Sector 14, the campus houses 84 classrooms, 11 laboratories, a 600‑seat auditorium, an Olympic‑standard 25m swimming pool, dedicated Junior School with safe play yards, and a 12,000‑volume library that opens early and closes late.</p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

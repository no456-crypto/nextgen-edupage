import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, ProseLayout, Prose, CalloutCard, Stat } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/")({
  head: () => ({
    meta: [
      { title: "About Us — St. Mary's School, Hisar" },
      { name: "description", content: "St. Mary's School, Tosham Road, Hisar — a CBSE co-educational institution offering Humanities, Science and Commerce, guided by the National Education Policy." },
      { property: "og:title", content: "About St. Mary's School, Hisar" },
      { property: "og:description", content: "A co-educational CBSE school dedicated to academic excellence and holistic growth." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="About"
      title="A co-educational CBSE school built on values and rigour."
      description="St. Mary's is a co-educational institution dedicated to developing intellectual curiosity and personal growth in each individual through a well-balanced curriculum, with a holistic approach in Humanities, Science and Commerce streams."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
    >
      <ProseLayout
        sidebar={
          <>
            <div className="grid grid-cols-2 gap-4">
              <Stat v="CBSE" l="Affiliated · 530444" />
              <Stat v="104+" l="Faculty members" />
              <Stat v="100%" l="Class X & XII pass rate" />
              <Stat v="11,938 m²" l="Total campus area" />
            </div>
            <CalloutCard
              title="Quick Links"
              items={["Vision & Mission", "Aims & Objectives", "Messages from leadership", "Mandatory Disclosure"]}
              to="/about/vision"
              ctaLabel="Read our vision"
            />
          </>
        }
      >
        <Prose>
          <p>
            Students at St. Mary's are prepared for the All India Secondary and Senior Secondary Examination under the
            guidelines of the National Education Policy (NEP). Our academic programme is built around the needs of the
            competitive world we live in. Based on grades and school assessments, students are provided instructions
            that will help them succeed.
          </p>
          <h2>What we promise every child</h2>
          <p>
            Our goal is to build an academic programme that is both vigorous and motivating. We help students develop
            academic skills, content knowledge, healthy habits and sound decision-making skills. In the process, we also
            expose them to situations they will face in the future. We provide a safe and positive learning environment,
            ensuring a successful assimilation of contextual learning.
          </p>
          <h2>A community of evolving learners</h2>
          <p>
            We believe that children's lives change when their natural passion for learning is nurtured and transformed
            into habits of life-long learning and reflection. Moreover, the world changes as these children learn to
            serve country and community with wisdom, conviction, and compassion.
          </p>
          <h2>Affiliation & Recognition</h2>
          <ul>
            <li>Affiliated to the Central Board of Secondary Education (CBSE), New Delhi — <strong>Affiliation No. 530444</strong></li>
            <li>School Code: <strong>40430</strong></li>
            <li>Recognised by the Directorate of Education, Government of Haryana</li>
            <li>Senior Secondary streams offered: Humanities, Science (Medical / Non-Medical) and Commerce</li>
          </ul>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

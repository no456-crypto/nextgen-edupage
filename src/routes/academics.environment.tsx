import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/environment")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/academics/environment",
    title: "Learning Environment — St. Mary's School, Hisar",
    description: "The learning environment at St. Mary's School, Hisar \u2014 classrooms, labs, library and campus facilities.",
  }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Learning Environment at SMS" breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Learning Environment" }]}>
      <ProseLayout sidebar={<CalloutCard title="Facilities" items={["Smart-board classrooms", "Two-lakh sq. ft. campus", "Senior & Junior libraries", "Music & Art rooms", "Indoor & outdoor sports", "CCTV-monitored campus", "Medical room with nurse", "Hygienic canteen"]} to="/about/excellence" ctaLabel="See achievements" />}>
        <Prose>
          <p>
            St. Mary's School is a school where pupils are taught to think by teachers who inspire them. We provide
            them with abilities, techniques and interest that will drive them towards love for knowledge throughout
            their lives. Excellent classroom teaching forms the base of an education at St. Mary's.
          </p>
          <p>
            Teachers make an effort to teach according to each pupil's abilities. Each pupil is encouraged to develop
            his/her interest towards academics and extra-curricular activities, in and outside school. We provide all
            students with opportunities for a distinctive, personal education in a learner-centred and learner-active
            environment where they develop responsibility for their own progress.
          </p>
          <h2>How we think about learning</h2>
          <p>
            We highly value independent, critical and creative thinking, and the construction of problem-solving
            strategies across the curriculum. We encourage students to think and learn in a variety of ways and to
            develop a regard for themselves as learners in a lifelong process.
          </p>
          <h2>The physical environment</h2>
          <p>
            The physical environment of the school has been effectively planned to capture the natural curiosity of
            young students. The arrangement of the indoor setting reflects the flexibility of the programme — students
            can move freely, select their activities and use a variety of learning materials. Classroom areas are safe,
            stimulating, colourful and conducive for young learners.
          </p>
          <h2>Technology integration</h2>
          <p>
            All learning activities are related to the active application of information technology skills, including
            extensive use of interactive multimedia and internet resources for research and communication. We recognise
            that young children learn best through direct sensory encounters rather than through abstract and formal
            academic procedures.
          </p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

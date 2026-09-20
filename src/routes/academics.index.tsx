import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";
import studyImg from "@/assets/gallery/BH3A6907.jpg.asset.json";

export const Route = createFileRoute("/academics/")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/academics/",
    title: "Academics Overview — St. Mary's School, Hisar",
    description: "Progressive, learner-centric pedagogy spanning Primary, Middle and Senior School at St. Mary's, Hisar.",
  }),
  component: () => (
    <SimplePage
      eyebrow="Academics"
      title="Academics at St. Mary's"
      description="A community of evolving learners — multi-skill, learner-centric, value-based."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Academics" }]}
    >
      <ProseLayout
        sidebar={
          <CalloutCard
            title="Explore Academics"
            items={["Learning Environment", "Primary Section (I–V)", "Secondary (VI–X)", "Senior Secondary (XI–XII)", "Counselling", "Book List"]}
            to="/academics/environment"
            ctaLabel="See the environment"
          />
        }
      >
        <figure className="mb-8 overflow-hidden rounded-2xl border border-border bg-card">
          <img src={studyImg.url} alt="Senior students reading science textbooks in the academic block" loading="lazy" className="aspect-[16/9] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Senior students at St. Mary's, Hisar</figcaption>
        </figure>
        <Prose>
          <p>

            St. Mary's School nurtures a community of evolving learners by providing engaging educational experiences
            through progressive pedagogical practices. The curriculum focuses on multi-skill, learner-centric
            activities to develop thinking skills, action-oriented abilities and value-based societal sensibilities.
          </p>
          <p>
            Inspired by great thinkers and educationists like Mahatma Gandhi, Nelson Mandela, Rabindranath Tagore and
            J. Krishnamurthy, we groom children to be nation builders and catalysts of change. Our team of qualified
            teachers is committed to providing a comprehensive learning programme — individualised for different types
            of learners — that ensures every child emerges a 'Winner'.
          </p>
          <h2>Primary School</h2>
          <p>
            The junior school has a well-designed curriculum to meet the needs of modern times. Children indulge in
            multifarious activities throughout the year — Art Competitions, Annual Days, Grandparents Day, Magic Shows,
            Class Presentations — that mould them into multifaceted personalities. Special Assemblies on Diwali,
            Dussehra, Christmas, Children's Day, Republic Day and Independence Day teach the value of cultural
            festivals. Computers are an integral part of the curriculum from the earliest years.
          </p>
          <h2>Middle School</h2>
          <p>
            The middle school curriculum marks a shift from teaching to learning. The focus is on equipping students
            with essential skills and giving them confidence to use them effectively in real-life situations.
            Interaction between learner and teacher is emphasised; collaborative learning, projects and practical
            exercises encourage interaction among students. The curriculum lays stress on knowledge beyond books and
            discourages rote learning.
          </p>
          <h2>Senior School</h2>
          <p>
            In the senior wing the pedagogy is 'Child Centred' — interactive, experimental and facilitative. Project
            Based Learning, Field Visits, Debates, Declamations, Symposiums, Power Point Presentations, Panel
            Discussions, Community Service Projects and Guest Lectures by eminent personalities from diversified
            portfolios are regular features. Stretching the boundaries of learning leaves an indelible imprint on the
            students' minds.
          </p>
          <h2>Professional Development</h2>
          <p>
            Continuous Professional Development Programs ensure the teaching fraternity is always updated with the
            latest in technology and pedagogy, so we can meet the needs of a vibrant and robust society.
          </p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

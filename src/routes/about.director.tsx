import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, PersonCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/director")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/about/director",
    title: "Directors' Message — St. Mary's School, Hisar",
    description: "Message from the Directors of St. Mary's School, Tosham Road, Hisar.",
  }),
  component: () => (
    <SimplePage eyebrow="Leadership" title="Message from the Directors" breadcrumbs={[{ label: "About", to: "/about" }, { label: "Directors" }]}>
      <PersonCard
        name="Mr. Anil Taneja · Mr. Vivek Goyal · Mr. Ajay Goel"
        role="Directors"
        initials="D"
        message={`Few things have greater importance to parents than the education of their children. Every parent looks for academic excellence, good values, and discipline for their children. Choosing the right school for them is therefore a crucial decision.

SMS provides high standards for educational excellence to their students. We stimulate creativity and develop problem-solving capability in each student. As a family-oriented school, we believe that partnership between the family and school is the foundation of a student's fulfillment and success in later life.

All the dynamic institutions in the world today look forward to introducing and affecting a creative approach in educational curriculum. Teachers play a major role in implementing and supporting the students to gain competence in their efforts. Our objective at SMS is to provide a happy, balanced and challenging environment where our students have an opportunity to fulfill their individual talents and goals.

In parallel, we provide a wide range of cultural, sporting and co-curricular activities and a chance to exercise leadership in a sensible and respectful environment. We deeply appreciate the trust you have placed in us as your child's educational institution, and we strive to meet your expectations with utmost dedication.`}
      />
    </SimplePage>
  ),
});

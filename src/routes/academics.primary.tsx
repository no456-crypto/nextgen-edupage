import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/primary")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/academics/primary",
    title: "Primary Section (I–V) — St. Mary's School, Hisar",
    description: "Primary section, Classes I to V, at St. Mary's School, Hisar \u2014 foundational literacy, numeracy and activity-based learning.",
  }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Primary Section · Classes I to V" breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Primary" }]}>
      <ProseLayout sidebar={<CalloutCard title="At a glance" items={["Classes I to V", "Minimum age for Class I: 6+ years", "Foundational literacy & numeracy", "Active co-curricular calendar", "Special Assemblies & festivals"]} />}>
        <Prose>
          <p>
            Primary school is an important chapter in a child's education. It comprises Classes I to V at St. Mary's
            School. A student should be 6+ in age to seek admission in Class I.
          </p>
          <p>
            At the primary level, St. Mary's main aim is to give students a strong grasp of the English language, the
            mother tongue and Mathematics. Students are encouraged to participate in co-curricular activities and
            community involvement programmes.
          </p>
          <h2>Foundations for life</h2>
          <p>
            At this level the school provides students with a basic understanding of various subjects as well as the
            skills they will use throughout their lives. The school also provides fundamental skills that will be the
            foundation for the rest of their academic career.
          </p>
          <h2>Learning that feels like joy</h2>
          <p>
            Children indulge in multifarious activities throughout the year — Art Competitions, Annual Days,
            Grandparents Day, Magic Shows, Class Presentations. Learning is made fun by including various games related
            to the curriculum in classroom teaching; such activities develop the mind and thinking ability of
            children. Computers are introduced gently through games and child-friendly software.
          </p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

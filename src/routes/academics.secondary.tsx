import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/academics/secondary")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/academics/secondary",
    title: "Secondary (VI–X) — St. Mary's School, Hisar",
    description: "Secondary section, Classes VI to X, at St. Mary's School, Hisar \u2014 a broad CBSE curriculum with specialist subject teachers.",
  }),
  component: () => (
    <SimplePage eyebrow="Academics" title="Secondary Section · Classes VI to X" breadcrumbs={[{ label: "Academics", to: "/academics" }, { label: "Secondary" }]}>
      <ProseLayout sidebar={<CalloutCard title="At a glance" items={["Classes VI to X", "Specialist subject teachers", "Science, Computing, Arts, Languages", "Inter-school sports & projects", "CBSE All India Secondary Exam (Class X)"]} />}>
        <Prose>
          <p>
            Secondary education at St. Mary's begins for most students at the age of 11. From the age of 11 to 16
            students study a broad range of subjects such as music, sciences, mathematics and more.
          </p>
          <h2>What we set out to do</h2>
          <p>
            The school tries to create love, unity and patriotism among all students. This leads to the promotion of
            peace generally and respect for the country. From primary school to secondary school students are
            introduced to more subjects like Computer Studies, Arts, Craft, Music, Business Studies, Physics,
            Chemistry — so they can choose the subjects they are most interested in for their future career.
          </p>
          <h2>Science, sport, environment</h2>
          <p>
            Students take part in science symposiums and projects where they create innovative projects and
            research. They are prepared for a rapidly changing economy and learn to socialise, make presentations and
            speak in public. Through different sports they express their talents fully through inter-school
            competitions. Through Biology and Geography they learn about the environment and the importance of caring
            for it.
          </p>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

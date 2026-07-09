import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/co-curricular/assembly")({
  head: () => ({
    meta: [
      { title: "Special Assembly · Co-Curricular · St. Mary's, Hisar" },
      { name: "description", content: "Morning and Special Assemblies at St. Mary's help students identify talents, set goals and develop leadership, empathy and values." },
      { property: "og:title", content: "Special Assembly · St. Mary's, Hisar" },
      { property: "og:description", content: "A platform for values, leadership and cultural expression." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Co-Curricular"
      title="Special Assembly"
      description="A platform to identify talents, share values and nurture leadership."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Co-Curricular", to: "/co-curricular/clubs" }, { label: "Special Assembly" }]}
    >
      <Prose>
        <p>
          Well planned and well executed Morning Assemblies can help children identify their talents, set future goals
          and develop intra-personal intelligence. They serve as a platform for transmitting cultural values and sharing
          important information about school activities and current events. Along with this, SPECIAL ASSEMBLIES are also
          an important part of our school education. By participating in these assemblies, each child can develop
          leadership skills. These assemblies provide opportunities to reinforce and instill values such as respect,
          empathy and kindness among students. Through different themes, speeches, stories and discussions during
          assemblies, students are exposed to positive role models and examples that encourage them to embrace these
          values in their daily lives. Ultimately, these special assemblies are just like a crucial tool for nurturing
          the best human resources to lead future generations. School ensures maximum participation of the class during
          these assemblies.
        </p>
      </Prose>
    </SimplePage>
  ),
});

import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, ProseLayout, CalloutCard } from "@/components/site/SimplePage";

export const Route = createFileRoute("/about/vision")({
  head: () => ({ meta: [{ title: "Vision & Mission — Saint Mary's" }, { name: "description", content: "Our vision, mission and the values that guide every classroom." }] }),
  component: () => (
    <SimplePage
      eyebrow="About"
      title="Vision & Mission"
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Vision & Mission" }]}
    >
      <ProseLayout
        sidebar={<CalloutCard title="Our Core Values" items={["Curiosity", "Compassion", "Courage", "Craft", "Community"]} />}
      >
        <Prose>
          <h2>Our Vision</h2>
          <p>To raise a generation of thoughtful, capable and compassionate young people — equipped to lead lives of meaning and to contribute to a more just, more humane world.</p>
          <h2>Our Mission</h2>
          <p>We pursue our vision through a learning experience that is academically rigorous, emotionally safe, artistically rich and ethically grounded. Every member of our community — student, teacher, parent and staff — is invited to learn alongside the children.</p>
          <h2>Our Promise to Every Child</h2>
          <ul>
            <li>You will be known — by your name, your interests, your story.</li>
            <li>You will be challenged — at the edge of what you can already do.</li>
            <li>You will be supported — by adults who believe in you.</li>
            <li>You will be celebrated — for who you are becoming, not just what you achieve.</li>
          </ul>
        </Prose>
      </ProseLayout>
    </SimplePage>
  ),
});

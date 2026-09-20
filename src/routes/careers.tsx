import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/careers")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/careers",
    title: "Employment Opportunities — St. Mary's School, Hisar",
    description: "Join the St. Mary's faculty and staff team. Current openings and how to apply.",
  }),
  component: () => (
    <SimplePage eyebrow="Work With Us" title="Employment Opportunities" description="Open positions and how to apply." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]}>
      <Prose>
        <p>
          All our staff vacancies are published below. Please check periodically for updates. If you don't see anything
          that suits you, please send us your resume and we will contact you if a suitable position comes up.
        </p>
        <h2>Contact Information</h2>
        <ul>
          <li>Phone: <a className="text-primary underline" href="tel:+918607777930">8607777930</a>, <a className="text-primary underline" href="tel:+918607777931">8607777931</a>, <a className="text-primary underline" href="tel:+918295052282">8295052282</a></li>
          <li>Email: <a className="text-primary underline" href="mailto:stmary9hsr.hr@gmail.com">stmary9hsr.hr@gmail.com</a></li>
          <li>Address: Tosham Road, 6 KM Stone, Hisar — 125 005, Haryana</li>
        </ul>
      </Prose>
    </SimplePage>
  ),
});

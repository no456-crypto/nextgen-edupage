import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/disclosure")({
  head: () => ({
    meta: [
      { title: "Mandatory Public Disclosure — Saint Mary's School" },
      { name: "description", content: "CBSE mandatory public disclosure information for Saint Mary's School." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="CBSE" title="Mandatory Public Disclosure" description="Statutory disclosure as per CBSE guidelines." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Disclosure" }]}>
      <Prose><p>Mandatory disclosure documents will be published here.</p></Prose>
    </SimplePage>
  ),
});

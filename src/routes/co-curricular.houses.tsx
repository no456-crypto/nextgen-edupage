import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

const houses = ["Venus", "Jupiter", "Mars", "Neptune"];

export const Route = createFileRoute("/co-curricular/houses")({
  head: () => ({
    meta: [
      { title: "House System · Co-Curricular · St. Mary's, Hisar" },
      { name: "description", content: "Four houses — Venus, Jupiter, Mars and Neptune — power a spirited calendar of inter-house competitions at St. Mary's." },
      { property: "og:title", content: "House System · St. Mary's, Hisar" },
      { property: "og:description", content: "Venus, Jupiter, Mars and Neptune — a year of spirited inter-house competition." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Co-Curricular"
      title="House System"
      description="Four houses. One spirited calendar of inter-house competition."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Co-Curricular", to: "/co-curricular/clubs" }, { label: "House System" }]}
    >
      <Prose>
        <p>The school has been divided into four houses:</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
          {houses.map((h) => (
            <div key={h} className="rounded-2xl border border-border bg-card p-6 text-center">
              <div className="font-display text-2xl text-primary">{h}</div>
            </div>
          ))}
        </div>
        <p>
          Each House is under the supervision of a House Mistress and has its own Prefect and House captains
          (Boys &amp; Girls) who are responsible for the maintenance of discipline in the House and largely in
          school. Various inter-house competitions are intermingled in day to day activities as per the school
          calendar.
        </p>
        <p>
          Each child can participate in one individual and two group activities during an academic session.
        </p>
      </Prose>
    </SimplePage>
  ),
});

import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/admissions/procedure")({
  head: () => ({ meta: [{ title: "Admission Procedure — Saint Mary's" }] }),
  component: () => (
    <SimplePage eyebrow="Admissions" title="Admission Procedure" description="Five clear steps from enquiry to enrolment." breadcrumbs={[{ label: "Admissions" }, { label: "Procedure" }]}>
      <Prose>
        <ol>
          <li><strong>Online application.</strong> Fill the application form and pay the non‑refundable registration fee of ₹1,000.</li>
          <li><strong>Document submission.</strong> Upload birth certificate, previous report card (Class I onward) and address proof.</li>
          <li><strong>Interaction.</strong> A short, friendly interaction with the child and parents — no written test for Pre‑Nursery to Class V.</li>
          <li><strong>Offer.</strong> Successful applicants receive a digital offer letter within 7 working days.</li>
          <li><strong>Confirmation.</strong> Pay the admission fee and complete medical/transport forms within 14 days.</li>
        </ol>
        <h2>Important dates</h2>
        <p>Registrations open <strong>1 December 2024</strong>. Final round closes <strong>28 February 2025</strong>. Late applications considered subject to seat availability.</p>
      </Prose>
    </SimplePage>
  ),
});

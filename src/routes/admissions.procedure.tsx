import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/admissions/procedure")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/admissions/procedure",
    title: "Admission Procedure — St. Mary's School, Hisar",
    description: "Admission procedure at St. Mary's School, Hisar \u2014 eligibility, registration, documents and selection.",
  }),
  component: () => (
    <SimplePage eyebrow="Admissions" title="Admission Procedure" description="Welcome to St. Mary's School. Here's how the admissions process works — step by step." breadcrumbs={[{ label: "Admissions" }, { label: "Procedure" }]}>
      <Prose>
        <p>
          Everyone at St. Mary's works hard to create an exciting, stimulating and caring environment, to enable each
          boy and girl to reach his/her full potential. All our pupils are also expected to make their own contribution
          to school life.
        </p>
        <p>
          We've developed an admissions process which looks at a pupil's current and potential academic ability as well
          as whether he/she will be happy in our school environment. We welcome boys and girls from all walks of life.
        </p>
        <h2>When admissions open</h2>
        <p>
          Students of all ages can apply at the time of announcement of admission by the school, usually in the month
          of <strong>January</strong>, at the beginning of the new session. The school reserves the right to close
          admissions once seats are filled.
        </p>
        <h2>How to apply</h2>
        <ol>
          <li>
            <strong>Pick up or download the registration form.</strong> Families begin the application by completing
            the registration form. It can be picked up from the admission office or e-mailed on request.
          </li>
          <li>
            <strong>Submit documents.</strong> The Admissions team requires the filled form along with:
            <ul>
              <li>A recommendation letter from the previous school</li>
              <li>Final school grades from the previous year, duly attested by the Head of the institution</li>
            </ul>
          </li>
          <li>
            <strong>Assessment & interaction.</strong> Students from Grade 6 to 12 are shortlisted on the basis of past
            school records and teacher recommendations. From Grade 6 onward, applicants visit St. Mary's for a short
            subject-aptitude assessment, followed by an interview with the Academic Head.
          </li>
          <li>
            <strong>Decision.</strong> Parents are notified of the decision within <strong>seven working days</strong>.
            The school offers admission to students whose record indicates they will succeed in our academic programme;
            we also consider talents in other fields, personality and self-confidence.
          </li>
          <li>
            <strong>Waiting pool.</strong> If places are not available for a particular grade, the student is placed in
            a waiting pool.
          </li>
        </ol>
        <h2>Contact the Admissions Team</h2>
        <p>
          For an appointment, call <a className="text-primary underline" href="tel:+918295052282">+91 8295052282</a>{" "}
          (Monday to Saturday, 8:00 am – 4:30 pm) or write to{" "}
          <a className="text-primary underline" href="mailto:stmary9hsr.hr@gmail.com">stmary9hsr.hr@gmail.com</a>.
          You can also reach the team directly:
        </p>
        <ul>
          <li>Mr. Bharat — <a className="text-primary underline" href="tel:+917015799275">7015799275</a></li>
          <li>Mr. Satish Sharma — <a className="text-primary underline" href="tel:+917988180899">7988180899</a></li>
          <li>Mr. Aashish Sharma — <a className="text-primary underline" href="tel:+917015982603">7015982603</a></li>
        </ul>
        <p className="text-sm text-muted-foreground">Address: 6 KM stone, Tosham Road, Hisar — 125 005, Haryana.</p>
      </Prose>
    </SimplePage>
  ),
});

import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/co-curricular/ncc-nss")({
  head: () => ({
    meta: [
      { title: "NCC / NSS · Co-Curricular · St. Mary's, Hisar" },
      { name: "description", content: "NCC and NSS at St. Mary's — building character, leadership and community service through 'Education Through Service'." },
      { property: "og:title", content: "NCC / NSS · St. Mary's, Hisar" },
      { property: "og:description", content: "Education Through Service — building character, leadership and citizenship." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Co-Curricular"
      title="NCC / NSS"
      description="Not Me But You — building responsible citizens through service."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Co-Curricular", to: "/co-curricular/clubs" }, { label: "NCC / NSS" }]}
    >
      <Prose>
        <p>
          The future of any nation is largely related to the quality of its human beings. It is essential for the
          development of the youth into confident leaders with requisite character qualities and personal attributes,
          so that they can take their place as responsible citizens of the country. To achieve this objective, the
          youth needs to be exposed, besides academics, to such activities which help them in developing their
          personality and character and in turn making them a good leader.
        </p>
        <p>
          Days are gone when students used to stick to their school books and notes to achieve high scores with no
          exposure to the real world outside the books. Today, it has become very important for every student to get
          involved in extra-curricular activities which help them experience the world they are supposed to live in
          after completing their education. Hence, it imparts practical knowledge of the outside world to the students
          through the means of various competitions, making a student confident, practical and self-sufficient. These
          activities not only work as a stress buster but also help students expand their mental horizons.{" "}
          <strong>NCC</strong> is one such activity which school students can pursue to add to their learnings and
          aptitude.
        </p>
        <p>
          <strong>National Service Scheme</strong>, popularly known as <strong>NSS</strong>, is an extension of
          activities to the higher education system to orient the students to community service while they are studying
          in educational institutions, under the aegis of Ministry of Youth Affairs &amp; Sports, Govt. of India. It
          provides opportunity to the students of classes 11th &amp; 12th to take part in various Government-led
          community service activities and programmes. The primary objective is developing the personality and
          character of the student through voluntary community service. <em>"Education Through Service"</em> is the
          purpose of NSS.
        </p>
        <p>
          The motto of NSS — <em>"Not Me But You"</em> — reflects the essence of democratic living and upholds the need
          for selfless service. NSS helps the students develop appreciation for another person's point of view and also
          shows consideration for other living beings. The philosophy of NSS is well doctrined in this motto, which
          underlines the belief that the welfare of an individual is ultimately dependent on the welfare of society as
          a whole.
        </p>
        <p>
          Students can get some weightage during admissions in higher studies and other benefits as decided by the
          institution or university.
        </p>
      </Prose>
    </SimplePage>
  ),
});

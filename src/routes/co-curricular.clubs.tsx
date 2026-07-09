import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose, GridList } from "@/components/site/SimplePage";
import { Sparkles, Calculator, Cpu, BookOpen, HeartHandshake, Trophy, Music2, Palette, Megaphone, MapPin, Shield, Home, Calendar } from "lucide-react";

const clubs = [
  { icon: Sparkles, name: "Incredible India", desc: "Depicting cultural heritage, festivals and unity in diversity. Visits to historical places are regularly organised." },
  { icon: Calculator, name: "Brain Tree", desc: "Enhancing mathematical skills through quizzes, questionnaires and math models." },
  { icon: Cpu, name: "Computer Whiz", desc: "For students passionate about IT, computers and modern gadgets — learning more about how technology works." },
  { icon: BookOpen, name: "Jagriti Club", desc: "A Hindi lovers' club — 'Kavita Vachan', 'Hasya Kavita', 'Kahaani Likho', 'Hindi-Saptah' and more." },
  { icon: HeartHandshake, name: "Education for Life", desc: "Talk shows, counselling and role plays around social issues — balancing gender ratio, drug abuse and more." },
];

const houses = ["Venus", "Jupiter", "Mars", "Neptune"];

const sports = [
  "Aerobics", "Athletics", "Badminton", "Basketball", "Camping", "Cricket",
  "Football", "Judo", "Skating", "Trekking", "Table Tennis", "Volleyball",
];

const sections = [
  {
    id: "clubs",
    icon: Sparkles,
    title: "Clubs",
    body: (
      <>
        <Prose>
          <p>
            In an attempt to groom students in all aspects of life, the school has introduced various clubs to
            participate in and voice thoughts. Time-to-time meetings and activities are held under these clubs, and
            each student enrolls in at least two.
          </p>
        </Prose>
        <div className="mt-6">
          <GridList
            items={clubs}
            cols={3}
            render={(c) => (
              <div key={c.name} className="rounded-2xl border border-border bg-card p-6 hover-lift">
                <div className="h-11 w-11 rounded-lg bg-primary-soft text-primary grid place-items-center mb-4">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="font-display text-lg">{c.name}</div>
                <p className="text-sm text-muted-foreground mt-1.5">{c.desc}</p>
              </div>
            )}
          />
        </div>
      </>
    ),
  },
  {
    id: "houses",
    icon: Home,
    title: "House System",
    body: (
      <>
        <Prose>
          <p>
            The school has been divided into four houses:
          </p>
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
      </>
    ),
  },
  {
    id: "trips",
    icon: MapPin,
    title: "Trips & Excursions",
    body: (
      <Prose>
        <p>
          There is a proverb that goes, "I hear and I forget; I see and I remember; I do and I comprehend" and it
          refers to the idea that seeing something being done at a certain location helps students remember it better.
          Excursions are an important part of school education. Travelling expands horizons and school life is incomplete
          without the fun of educational Tours and Excursions. St Mary's discreetly organises educational trips to
          strategically and historically important places and facilitates for students to reach out for information
          beyond the textbooks. These trips give exciting educational experience which is deeper than the regular School
          environment affords. Every year, excursions are meticulously planned to add fun and enthusiasm which give the
          students and an opportunity to have a break from their hectic daily schedule.
        </p>
      </Prose>
    ),
  },
  {
    id: "art-music",
    icon: Palette,
    title: "Art & Music",
    body: (
      <Prose>
        <p>
          Art and music are integral to find a child prodigy. The essence of art education involves active
          collaborative learning, music, singing, acting, creative art, dance and other art forms which allow students
          to grow actively, explore innovative thoughts and capabilities with their classmates.
        </p>
        <p>
          Such activities encourage students to explore how to build a similar image, what resources they may acquire
          and how to use their skills. Art and music are believed to stimulate the creative part of the brain and help
          shape a person's growth.
        </p>
      </Prose>
    ),
  },
  {
    id: "sports",
    icon: Trophy,
    title: "Sports",
    body: (
      <>
        <Prose>
          <p>
            St. Mary's offers opportunities for a vast range of sports through world-class facilities — a
            beautifully maintained field for football, cricket and hockey; tennis, badminton and basketball courts; an
            indoor fitness and sports stadium; two multipurpose Sports Halls, two dance studios and a Handball alley.
          </p>
          <p>
            All sports are supported by excellent coaches, many of whom have represented their state or country. The
            Physical Education &amp; Sports Department believes that the unique learning opportunities of physical
            education should allow students to build knowledge, skills, positive attitude and personality.
          </p>
        </Prose>
        <div className="mt-6 flex flex-wrap gap-2">
          {sports.map((s) => (
            <span key={s} className="rounded-full border border-border bg-card px-4 py-1.5 text-xs">{s}</span>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "assembly",
    icon: Megaphone,
    title: "Special Assembly",
    body: (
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
    ),
  },
  {
    id: "ncc-nss",
    icon: Shield,
    title: "NCC / NSS",
    body: (
      <Prose>
        <p>
          The future of any nation is largely related to the quality of its human beings. It is essential for the
          development of the youth into confident leaders with requisite character qualities and personal attributes, so
          that they can take their place as responsible citizens of the country. To achieve this objective, the youth
          needs to be exposed, besides academics, to such activities which help them in developing their personality and
          character and in turn making them a good leader.
        </p>
        <p>
          Days are gone when students used to stick to their school books and notes to achieve high scores with no
          exposure to the real world outside the books. Today, it has become very important for every student to get
          involved in extra-curricular activities which help them experience the world they are supposed to live in after
          completing their education. Hence, it imparts practical knowledge of the outside world to the students through
          the means of various competitions, making a student confident, practical and self-sufficient. These activities
          not only work as a stress buster but also help students expand their mental horizons. <strong>NCC</strong> is
          one such activity which school students can pursue to add to their learnings and aptitude.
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
          underlines the belief that the welfare of an individual is ultimately dependent on the welfare of society as a
          whole.
        </p>
        <p>
          Students can get some weightage during admissions in higher studies and other benefits as decided by the
          institution or university.
        </p>
      </Prose>
    ),
  },
];

export const Route = createFileRoute("/co-curricular/clubs")({
  head: () => ({
    meta: [
      { title: "Co-Curricular — Clubs, Houses, Sports, NCC/NSS · St. Mary's, Hisar" },
      { name: "description", content: "Clubs, House System, Trips, Art & Music, Sports, Special Assemblies and NCC/NSS at St. Mary's School, Hisar." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Co-Curricular"
      title="Life beyond the classroom."
      description="Co-Curricular activities help students develop social skills, intellectual skills, moral values and personality. The school is well aware that education starts the moment a child steps into the school premises."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Co-Curricular" }]}
    >
      <Prose>
        <p>
          To make learning fun and lasting, SMS provides students opportunities of participating in and organising
          various events, competitions, special assemblies and cultural activities. Besides intellectual development
          inside the classroom, aesthetic development, character building, spiritual and moral values, physical growth
          and creativity — every trait is better inculcated through different activities.
        </p>
      </Prose>

      <div className="mt-12 flex flex-wrap gap-2 mb-10">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors">
            <s.icon className="h-4 w-4" /> {s.title}
          </a>
        ))}
      </div>

      <div className="space-y-16">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="font-display text-2xl lg:text-3xl mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <s.icon className="h-6 w-6 text-primary" /> {s.title}
            </h2>
            {s.body}
          </section>
        ))}
      </div>
    </SimplePage>
  ),
});

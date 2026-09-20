import { pageHead } from "@/lib/seo";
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

const calendar = [
  { occasion: "World Health Day", date: "7 Apr 2026", c1_3: "Introduction Activity", c4_6: "Salad Decoration (Art Dept.) Inter House", c7_8: "Healthy Menu Card (Science Dept.) Inter House", c9_10: "" },
  { occasion: "World Heritage Day", date: "18 Apr 2026", c1_3: "Shape Sorting", c4_6: "", c7_8: "Heritage quiz Classes 7-8 (S.St. Dept.) Inter House", c9_10: "" },
  { occasion: "Earth Day", date: "22 Apr 2026", c1_3: "Fresher's Party (Class I), English Calligraphy (Class II & III)", c4_6: "Slogan Writing on Earth Day (Science Dept.) Intra Class", c7_8: "", c9_10: "Poster Making on Earth Day (S.St. Dept.) Intra Class" },
  { occasion: "International Dance Day", date: "29 Apr 2026", c1_3: "Fashion Show, Ramp Walk (Activity & Computer Dept.)", c4_6: "Fashion Show, Ramp Walk (Activity & Computer Dept.)", c7_8: "Fashion Show, Ramp Walk (Activity & Computer Dept.)", c9_10: "Fashion Show, Ramp Walk (Activity & Computer Dept.)" },
  { occasion: "Labour Day", date: "1 May 2026", c1_3: "Helper awareness activity", c4_6: "Thank You card making (Activity Dept.) Intra Class", c7_8: "", c9_10: "" },
  { occasion: "Rabindranath Jayanti", date: "7 May 2026", c1_3: "Hindi Calligraphy", c4_6: "English Poem Recitation (English Dept.) Inter House", c7_8: "Poem Recitation (Hindi Dept.) Inter House", c9_10: "" },
  { occasion: "World Red Cross Day", date: "8 May 2026", c1_3: "First Aid Training", c4_6: "First Aid Box Making (Co-ordinator) Judgement by Ms. Santosh Medical (Intra Class)", c7_8: "", c9_10: "First Aid Training by Ms Santosh" },
  { occasion: "Kargil Vijay Diwas", date: "25 Jul 2026", c1_3: "Pool Party", c4_6: "", c7_8: "Singing Competition (Patriotic Song) (English Dept.) Inter House", c9_10: "" },
  { occasion: "Independence Cultural Fest", date: "15 Aug 2026", c1_3: "", c4_6: "", c7_8: "Dance Performances of Various Forms (Music Dept.)", c9_10: "" },
  { occasion: "National Sports Day", date: "29 Aug 2026", c1_3: "Little Chef Fiesta", c4_6: "Races (Sports Dept.) Inter House", c7_8: "Yoga Competition (7-8) (Sports Dept.) Inter House", c9_10: "" },
  { occasion: "Hindi Diwas", date: "8 Sep 2026", c1_3: "Hindi Poem/Song Activity", c4_6: "", c7_8: "Celebration by 7-8, Students (Hindi Dept)", c9_10: "" },
  { occasion: "International Day of Older People", date: "1 Oct 2026", c1_3: "Grandparent's Day Celebration (Classes 1 to 4)", c4_6: "", c7_8: "", c9_10: "" },
  { occasion: "Gandhi Jayanti", date: "2 Oct 2026", c1_3: "", c4_6: "Cleanliness Drive (Co-ordinator)", c7_8: "Cleanliness Drive (Co-ordinator)", c9_10: "" },
  { occasion: "Indian Airforce Day", date: "8 Oct 2026", c1_3: "Clay Moulding", c4_6: "Paper folding activity (Art Dept.) Intra Class", c7_8: "News Paper Dress Making (Art Dept.) Inter House", c9_10: "PPT Presentation (Comp. Dept.) Inter House" },
  { occasion: "U.N. Day", date: "24 Oct 2026", c1_3: "Toy Talk Show", c4_6: "U.N. Day Quiz (S.St. Dept.) Inter House", c7_8: "Book character competition (Eng Dept.) Intra Class", c9_10: "" },
  { occasion: "National Unity Day", date: "31 Oct 2026", c1_3: "", c4_6: "English Calligraphy (4-5) Eng. Dept., Hindi Calligraphy (6) Hindi Dept. Intra Class", c7_8: "", c9_10: "Declamation (Eng. Dept.) Inter House" },
  { occasion: "Deepawali", date: "5 Nov 2026", c1_3: "Ramayana (1-6) Hindi & Activity Dept.", c4_6: "", c7_8: "Rangoli Theme: Deepawali (Art Dept.) Intra Class (7 to 10)", c9_10: "" },
  { occasion: "National Cancer Awareness Day", date: "7 Nov 2026", c1_3: "Groom Yourself", c4_6: "Role Play (S.St. Dept.) Intra Class", c7_8: "Science Quiz (Science Dept.) Inter Class", c9_10: "" },
  { occasion: "Children's Day", date: "13 Nov 2026", c1_3: "Picnic", c4_6: "Picnic", c7_8: "", c9_10: "Races (Sports Dept.) (7 to 10)" },
  { occasion: "School Banking Simulation", date: "20 Nov 2026", c1_3: "School Banking Simulation (7 to 12)", c4_6: "", c7_8: "", c9_10: "" },
  { occasion: "Constitution Day", date: "26 Nov 2026", c1_3: "Pyjama Party", c4_6: "", c7_8: "", c9_10: "Mock Parliament (S.St. Dept.)" },
  { occasion: "World AIDS Day", date: "1 Dec 2026", c1_3: "Painting on the Spot", c4_6: "", c7_8: "", c9_10: "Mime (Maths Dept.) Inter House" },
  { occasion: "Exhibition", date: "3 Dec 2026", c1_3: "Exhibition for classes (5-10)", c4_6: "", c7_8: "", c9_10: "" },
  { occasion: "Energy Conservation", date: "14 Dec 2026", c1_3: "Movie Time", c4_6: "Nukkad Natak (Hindi Dept.) Inter House", c7_8: "Class 7: Slogan Writing Save Water; Class 8: Poster Making Say no to Plastic (Art Dept.) Intra Class", c9_10: "" },
  { occasion: "Mathematics Day", date: "22 Dec 2026", c1_3: "Number Treasure Hunt", c4_6: "Maths Relay (Intra Class)", c7_8: "Maths Puzzle Suduko (Intra Class)", c9_10: "Maths Quiz (Maths Dept.) Inter House" },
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
  {
    id: "activity-calendar",
    icon: Calendar,
    title: "Activity Calendar 2026-27",
    body: (
      <>
        <Prose>
          <p>
            The annual activity calendar maps out the year-round co-curricular engagements for every class group.
            From health and heritage celebrations to sports, arts and national observances, each event is designed to
            complement classroom learning with hands-on experience.
          </p>
        </Prose>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="min-w-[900px] w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-primary-soft text-left">
                <th className="px-4 py-3 font-display text-foreground whitespace-nowrap">Occasion</th>
                <th className="px-4 py-3 font-display text-foreground whitespace-nowrap">Date</th>
                <th className="px-4 py-3 font-display text-foreground whitespace-nowrap">Classes 1-3</th>
                <th className="px-4 py-3 font-display text-foreground whitespace-nowrap">Classes 4-6</th>
                <th className="px-4 py-3 font-display text-foreground whitespace-nowrap">Classes 7-8</th>
                <th className="px-4 py-3 font-display text-foreground whitespace-nowrap">Classes 9-10</th>
              </tr>
            </thead>
            <tbody>
              {calendar.map((row, i) => (
                <tr key={i} className="border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 align-top font-medium text-foreground whitespace-nowrap">{row.occasion}</td>
                  <td className="px-4 py-3 align-top text-muted-foreground whitespace-nowrap">{row.date}</td>
                  <td className="px-4 py-3 align-top text-foreground/80 min-w-[180px]">{row.c1_3 || "—"}</td>
                  <td className="px-4 py-3 align-top text-foreground/80 min-w-[180px]">{row.c4_6 || "—"}</td>
                  <td className="px-4 py-3 align-top text-foreground/80 min-w-[180px]">{row.c7_8 || "—"}</td>
                  <td className="px-4 py-3 align-top text-foreground/80 min-w-[180px]">{row.c9_10 || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),
  },
];

export const Route = createFileRoute("/co-curricular/clubs")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/co-curricular/clubs",
    title: "Co-Curricular — Clubs, Houses, Sports, NCC/NSS · St. Mary's, Hisar",
    description: "Clubs, House System, Trips, Art & Music, Sports, Special Assemblies and NCC/NSS at St. Mary's School, Hisar.",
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

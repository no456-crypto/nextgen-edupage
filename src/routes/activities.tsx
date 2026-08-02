import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";
import ph1 from "@/assets/gallery/104.jpg_.asset.json";
import ph2 from "@/assets/gallery/2024-3.jpg_.asset.json";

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

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Activity Calendar 2026-27 · St. Mary's, Hisar" },
      { name: "description", content: "The annual activity calendar at St. Mary's — year-round co-curricular events for every class group, from health and heritage to sports, arts and national observances." },
      { property: "og:title", content: "Activity Calendar 2026-27 · St. Mary's, Hisar" },
      { property: "og:description", content: "Year-round co-curricular engagements mapped for every class group." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Activities"
      title="Activity Calendar 2026-27"
      description="Year-round co-curricular engagements mapped for every class group."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Activities" }]}
    >
      <Prose>
        <p>
          The annual activity calendar maps out the year-round co-curricular engagements for every class group. From
          health and heritage celebrations to sports, arts and national observances, each event is designed to
          complement classroom learning with hands-on experience.
        </p>
      </Prose>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <figure key="0" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph1.url} alt="Annual school function grounds" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Annual school function grounds</figcaption>
        </figure>
        <figure key="1" className="overflow-hidden rounded-2xl border border-border bg-card">
          <img src={ph2.url} alt="Cultural performance during the fest" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="p-3 text-xs text-foreground/70">Cultural performance during the fest</figcaption>
        </figure>
      </div>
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
    </SimplePage>
  ),
});

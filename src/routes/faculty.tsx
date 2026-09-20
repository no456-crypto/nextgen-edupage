import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";
import staffPhoto from "@/assets/staff.jpg.asset.json";

type Person = { n: string; q: string; r: string; e: string };

const administration: Person[] = [
  { n: "Mrs. Shailly Mehta", q: "M.Sc., B.Ed.", r: "Principal", e: "28" },
  { n: "Mrs. Anu Oberoi", q: "M.A., B.Ed.", r: "Vice Principal", e: "27" },
  { n: "Mrs. Anjali Jain", q: "B.Sc., B.Ed., MCA", r: "Academic Coordinator", e: "22" },
  { n: "Mrs. Richa Gaurav", q: "M.A., B.Ed., H.TET", r: "Primary Head", e: "13" },
  { n: "Ms. Shaifi Bhutani", q: "M.Sc., B.Ed., HTET", r: "Counsellor", e: "10" },
  { n: "Mrs. Manita Yadav", q: "M.A., B.Ed.", r: "Wellness Teacher", e: "15" },
];

const pgt: Person[] = [
  { n: "Mrs. Shalini Rajpal", q: "M.A., M.Phil.", r: "PGT", e: "24" },
  { n: "Mr. Gaurav", q: "M.Sc., B.Ed., HTET, CTET", r: "PGT", e: "12" },
  { n: "Mrs. Pooja Wadhera", q: "M.Sc., B.Ed.", r: "PGT", e: "13" },
  { n: "Mr. Deepak", q: "B.A. (Vocal), M.A.", r: "PGT", e: "14" },
  { n: "Mr. Ajay Saini", q: "M.Tech., MBA", r: "PGT", e: "14" },
  { n: "Mrs. Neelu", q: "M.A., B.Ed., D/P Art", r: "PGT", e: "17" },
  { n: "Mr. Nirmal Sharma", q: "M.Sc., B.Ed., MBA, CTET", r: "PGT", e: "11" },
  { n: "Mrs. Priti Ahlawadi", q: "M.Sc., B.Ed.", r: "PGT", e: "7" },
  { n: "Mrs. Seenam Sehgal", q: "M.Com., MBA, B.Ed.", r: "PGT", e: "11" },
  { n: "Mrs. Kritika", q: "M.Com., B.Ed.", r: "PGT", e: "11" },
  { n: "Mrs. Abna", q: "B.P.Ed., M.P.Ed.", r: "PGT", e: "10" },
  { n: "Mr. Gopal Krishan", q: "M.A., B.Ed.", r: "PGT", e: "12" },
  { n: "Mr. Sanjay Kumar", q: "M.Sc., B.Ed.", r: "PGT", e: "3" },
  { n: "Mr. Yashpal Singh", q: "B.Tech., M.A., B.Ed., HTET, NET", r: "PGT", e: "2" },
];

const tgt: Person[] = [
  { n: "Mrs. Jyoti", q: "B.A., B.Ed.", r: "TGT", e: "27" },
  { n: "Mrs. Seema Dutt", q: "M.A., B.Ed.", r: "TGT", e: "28" },
  { n: "Mrs. Sunila Bishnoi", q: "M.Sc., B.Ed.", r: "TGT", e: "18" },
  { n: "Mrs. Bindu Yadav", q: "M.Sc., B.Ed.", r: "TGT", e: "18" },
  { n: "Mrs. Sangeeta Jangra", q: "M.A., B.Ed. (Eng.), HTET", r: "TGT", e: "23" },
  { n: "Mrs. Kamlesh Duhan", q: "M.A., B.Ed.", r: "TGT", e: "20" },
  { n: "Mrs. Meenakshi Kalra", q: "M.A., B.Ed.", r: "TGT", e: "18" },
  { n: "Mrs. Kamlesh Mehta", q: "M.A., B.Ed.", r: "TGT", e: "16" },
  { n: "Mrs. Bindu Arora", q: "M.A., B.Ed., CTET, HTET", r: "TGT", e: "21" },
  { n: "Mrs. Anita Rani", q: "M.A., B.Ed., CTET, HTET", r: "TGT", e: "15" },
  { n: "Mrs. Kavita Bhakar", q: "M.A., B.Ed., HTET", r: "TGT", e: "23" },
  { n: "Mr. Yogesh Ahlawat", q: "M.Sc., B.Ed.", r: "TGT", e: "12" },
  { n: "Mrs. Shalu Rani", q: "M.A., B.Ed., HTET, CTET", r: "TGT", e: "20" },
  { n: "Mrs. Vandana Hasija", q: "M.Sc., M.A., B.Ed., HTET", r: "TGT", e: "13" },
  { n: "Mrs. Kavita Yadav", q: "B.Sc., B.Ed.", r: "TGT", e: "10" },
  { n: "Mrs. Ruman", q: "M.Phil., B.Ed.", r: "TGT", e: "16" },
  { n: "Mrs. Hardeep Kaur", q: "M.A., B.Ed. (Hindi & Eng.)", r: "TGT", e: "21" },
  { n: "Mrs. Reeta Chawla", q: "B.A., Prabhakar, O.T.", r: "TGT", e: "24" },
  { n: "Mrs. Santosh Kumari", q: "M.A., B.Ed., CTET, HTET", r: "TGT", e: "16" },
  { n: "Mrs. Geeta Rani", q: "B.A., B.Ed.", r: "TGT", e: "14" },
  { n: "Mrs. Meenakshi Grover", q: "M.Sc., B.Ed.", r: "TGT", e: "15" },
  { n: "Mrs. Sudesh Devi", q: "M.A., B.Ed., HTET", r: "TGT", e: "15" },
  { n: "Mrs. Mahak", q: "M.A., B.Ed.", r: "TGT", e: "12" },
  { n: "Mrs. Deepika Seth", q: "M.A., B.Ed.", r: "TGT", e: "10" },
  { n: "Mrs. Geeta", q: "MCA, B.Ed., M.Tech.", r: "TGT", e: "15" },
  { n: "Mrs. Neha Sharma", q: "M.A., B.Ed., HTET, CTET", r: "TGT", e: "7" },
  { n: "Mr. Yogesh Sharma", q: "B.A., B.Ed., Shastri", r: "TGT", e: "9" },
  { n: "Mrs. Geeta Anil", q: "B.Sc., B.Ed.", r: "TGT", e: "13" },
  { n: "Mr. Sandeep Singh", q: "M.Tech., B.Ed.", r: "TGT", e: "4" },
  { n: "Mrs. Pinki", q: "M.A., B.Ed.", r: "TGT", e: "22" },
  { n: "Mrs. Sheetal", q: "M.Sc., B.Ed.", r: "TGT", e: "5" },
  { n: "Mrs. Suman", q: "M.Sc., B.Ed.", r: "TGT", e: "7" },
  { n: "Mrs. Rupa Rani", q: "M.A., B.Ed.", r: "TGT", e: "13" },
  { n: "Mrs. Ritu", q: "M.Sc., B.Ed.", r: "TGT", e: "9" },
  { n: "Mrs. Seema Sharma", q: "M.Sc., B.Ed.", r: "TGT", e: "8" },
  { n: "Mrs. Tamana Dhawan", q: "M.A., B.Ed.", r: "TGT", e: "6" },
  { n: "Mr. Kuldeep", q: "M.Sc., B.Ed.", r: "TGT", e: "10" },
  { n: "Mrs. Kirti", q: "B.B.A., B.Ed.", r: "TGT", e: "5" },
  { n: "Mrs. Parul", q: "M.Sc., B.Ed., HTET", r: "TGT", e: "9" },
  { n: "Mrs. Bhawana Taneja", q: "M.A., B.Ed.", r: "TGT", e: "8" },
  { n: "Mr. Kapil Grover", q: "Bhaskar in Music (Vocal)", r: "TGT", e: "12" },
  { n: "Mrs. Shilpa Kumari", q: "M.A., B.Ed.", r: "TGT", e: "—" },
  { n: "Mrs. Rohina Sharma", q: "M.A., B.Ed.", r: "TGT", e: "8" },
  { n: "Mrs. Nitu Kumari", q: "M.A., B.Ed.", r: "TGT", e: "10" },
];

const prt: Person[] = [
  { n: "Mrs. Kamini Massey", q: "M.A., B.Ed.", r: "PRT", e: "21" },
  { n: "Mrs. Neena Gupta", q: "M.A., B.Ed.", r: "PRT", e: "15" },
  { n: "Mr. Basant Kumar", q: "M.A., N.D.D.Y.", r: "PRT", e: "15" },
  { n: "Mrs. Reena Pawar", q: "B.A., NTT", r: "PRT", e: "18" },
  { n: "Mrs. Vandana", q: "M.A., B.Ed.", r: "PRT", e: "10" },
  { n: "Mrs. Asha Grover", q: "M.Phil., B.Ed.", r: "PRT", e: "15" },
  { n: "Mrs. Poonam", q: "M.A., B.Ed.", r: "PRT", e: "19" },
  { n: "Mrs. Rachna", q: "M.A., B.Ed., HTET, CTET", r: "PRT", e: "15" },
  { n: "Mrs. Anju Walecha", q: "B.A., B.Ed.", r: "PRT", e: "20" },
  { n: "Mrs. Shilpi", q: "MCA, B.Ed.", r: "PRT", e: "13" },
  { n: "Mrs. Manorama", q: "M.A., B.Ed., H.TET", r: "PRT", e: "15" },
  { n: "Mrs. Neeru Rani", q: "M.A., B.Ed.", r: "PRT", e: "8" },
  { n: "Mrs. Jasleen Kaur", q: "MBA, B.Ed., CTET", r: "PRT", e: "8" },
  { n: "Mrs. Sonika", q: "M.Com., B.Ed.", r: "PRT", e: "7" },
  { n: "Mrs. Taruna", q: "M.A., B.Ed.", r: "PRT", e: "14" },
  { n: "Mrs. Renu Godara", q: "M.Tech., B.Ed.", r: "PRT", e: "3" },
  { n: "Mrs. Alka Kamra", q: "B.Tech., M.Tech., B.Ed.", r: "PRT", e: "5" },
  { n: "Mrs. Pooja Chopra", q: "M.A., B.Ed.", r: "PRT", e: "15" },
  { n: "Mrs. Divya Kalra", q: "J.B.T., B.A.(Maths), B.Ed., M.A., H.TET, C.TET", r: "PRT", e: "12" },
  { n: "Mrs. Shabnam", q: "M.A., B.Ed.", r: "PRT", e: "27" },
  { n: "Mrs. Bhawana Poonia", q: "J.B.T., B.A., M.A.", r: "PRT", e: "2" },
  { n: "Mrs. Ritika Kundu", q: "B.A., B.F.A.", r: "PRT", e: "8" },
  { n: "Mrs. Anjana Bansal", q: "B.Sc., M.C.A., D.El.Ed.", r: "PRT", e: "8" },
  { n: "Mrs. Meghna Sharma", q: "N.T.T., B.A.", r: "PRT", e: "5" },
  { n: "Mrs. Pooja Sharma", q: "M.A., B.Ed.", r: "PRT", e: "13" },
  { n: "Mrs. Lovely", q: "M.A., B.Ed.", r: "PRT", e: "15" },
  { n: "Mrs. Meenu Devi", q: "B.A., B.Ed.", r: "PRT", e: "6" },
  { n: "Mrs. Meenu", q: "B.Com., J.B.T., Computer Diploma", r: "PRT", e: "6" },
  { n: "Mrs. Manju Nagpal", q: "B.A., B.Ed.", r: "PRT", e: "18" },
];

const pet: Person[] = [
  { n: "Mr. Rajbeer Singh", q: "M.P.Ed., M.Phil.", r: "PET", e: "18" },
  { n: "Mr. Manoj", q: "M.P.Ed., M.Phil.", r: "PET", e: "15" },
  { n: "Mr. Lalit Kumar", q: "B.A., B.P.Ed.", r: "PET", e: "8" },
];

const otherStaff: Person[] = [
  { n: "Mrs. Poonam Sharma", q: "M.A., B.Ed., M.Lib.", r: "Librarian", e: "8" },
  { n: "Mrs. Deepti", q: "B.A., N.T.T.", r: "N.T.T.", e: "5" },
  { n: "Mrs. Seema Rani", q: "M.A., N.T.T.", r: "N.T.T.", e: "8" },
  { n: "Mrs. Shipra Kalra", q: "M.A., B.Ed., N.T.T.", r: "N.T.T.", e: "6" },
];

const groups: { title: string; members: Person[] }[] = [
  { title: "Administration", members: administration },
  { title: "PGT — Post Graduate Teachers", members: pgt },
  { title: "TGT — Trained Graduate Teachers", members: tgt },
  { title: "PRT — Primary Teachers", members: prt },
  { title: "PET — Physical Education", members: pet },
  { title: "Other Staff", members: otherStaff },
];

export const Route = createFileRoute("/faculty")({
  staticData: { sitemap: true },
  head: () => pageHead({
    path: "/faculty",
    title: "Our Faculty — St. Mary's School, Hisar",
    description: "104+ qualified, learned and empathetic teachers across Administration, PGT, TGT, PRT, PET and support staff at St. Mary's, Hisar.",
  }),
  component: () => (
    <SimplePage
      eyebrow="Our People"
      title="The teachers who make this school."
      description="The faculty at SMS comprises 104+ well-qualified, learned and empathetic teachers with a desire to share the love of their subject with the students."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Faculty" }]}
    >
      <figure className="mb-12 rounded-3xl overflow-hidden border border-border bg-card shadow-soft">
        <img
          src={staffPhoto.url}
          alt="Faculty and staff of St. Mary's School, Hisar"
          className="w-full h-auto object-cover"
          loading="lazy"
        />
        <figcaption className="px-5 py-4 text-sm text-muted-foreground text-center">
          The Saint Mary's School faculty — 104+ educators dedicated to nurturing every child.
        </figcaption>
      </figure>
      <p className="text-foreground/80 max-w-3xl mb-12">
        We are fortunate to have teachers who are eager to improvise and adapt to new challenges and demands of today's
        competitive world. Creativity and innovation are the benchmarks in the field of pedagogy and we continuously
        strive to incorporate them. The teachers, in and out of the classroom, are actively involved in the
        co-curricular education offered to each and every student.
      </p>
      <div className="space-y-16">
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="font-display text-2xl mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" /> {g.title}
              <span className="text-sm text-muted-foreground font-sans">· {g.members.length}</span>
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-sm">
                <thead className="bg-primary-soft text-primary text-left">
                  <tr>
                    <th className="px-5 py-4 font-display">Name</th>
                    <th className="px-5 py-4 font-display">Designation</th>
                    <th className="px-5 py-4 font-display">Qualifications</th>
                    <th className="px-5 py-4 font-display whitespace-nowrap">Exp. (yrs)</th>
                  </tr>
                </thead>
                <tbody>
                  {g.members.map((m, i) => (
                    <tr key={m.n + i} className="border-t border-border">
                      <td className="px-5 py-3 font-medium">{m.n}</td>
                      <td className="px-5 py-3 text-primary">{m.r}</td>
                      <td className="px-5 py-3 text-muted-foreground">{m.q}</td>
                      <td className="px-5 py-3 whitespace-nowrap">{m.e}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </SimplePage>
  ),
});

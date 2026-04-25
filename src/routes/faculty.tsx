import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, GridList } from "@/components/site/SimplePage";
import { Download } from "lucide-react";

const groups = [
  {
    name: "Administration",
    members: [
      { n: "Dr. Anjali Sharma", r: "Principal", q: "Ph.D. (Education), DU" },
      { n: "Mr. Sanjay Verma", r: "Vice Principal — Senior", q: "M.Sc. Physics, B.Ed." },
      { n: "Mrs. Ritu Khanna", r: "Vice Principal — Junior", q: "M.A. English, B.Ed." },
      { n: "Ms. Sunita Rao", r: "Headmistress, Pre‑Primary", q: "M.A., NTT" },
      { n: "Mr. Arvind Mehta", r: "Director, Operations", q: "MBA, IIM‑A" },
      { n: "Mrs. Kavita Mehta", r: "Director, Academics", q: "M.Phil. Education" },
    ],
  },
  {
    name: "PGT (Post Graduate Teachers)",
    members: [
      { n: "Mr. Rakesh Tyagi", r: "PGT — Physics", q: "M.Sc., M.Ed." },
      { n: "Dr. Priya Bansal", r: "PGT — Chemistry", q: "Ph.D. Chemistry" },
      { n: "Mrs. Meera Joshi", r: "PGT — Biology", q: "M.Sc. Botany, B.Ed." },
      { n: "Mr. Naveen Aggarwal", r: "PGT — Mathematics", q: "M.Sc., NET" },
      { n: "Mrs. Anita Kapoor", r: "PGT — English", q: "M.A. English, M.Ed." },
      { n: "Mr. Deepak Khurana", r: "PGT — Economics", q: "M.A. Economics" },
      { n: "Ms. Pooja Malhotra", r: "PGT — Computer Sc.", q: "MCA" },
      { n: "Mr. Sandeep Yadav", r: "PGT — History", q: "M.A., NET" },
    ],
  },
  {
    name: "TGT (Trained Graduate Teachers)",
    members: [
      { n: "Mrs. Suman Rathi", r: "TGT — Mathematics", q: "B.Sc., B.Ed." },
      { n: "Mr. Amit Kataria", r: "TGT — Science", q: "B.Sc., B.Ed." },
      { n: "Mrs. Reema Goyal", r: "TGT — English", q: "B.A., B.Ed." },
      { n: "Mr. Mohit Saini", r: "TGT — Social Science", q: "B.A., B.Ed." },
      { n: "Ms. Neha Walia", r: "TGT — Hindi", q: "B.A. Hindi, B.Ed." },
      { n: "Mr. Tarun Sharma", r: "TGT — Sanskrit", q: "Shastri, B.Ed." },
    ],
  },
  {
    name: "PRT (Primary Teachers)",
    members: [
      { n: "Mrs. Geeta Lather", r: "PRT — Class V", q: "B.El.Ed." },
      { n: "Ms. Shilpa Arora", r: "PRT — Class IV", q: "B.Ed." },
      { n: "Mrs. Renu Sehgal", r: "PRT — Class III", q: "B.El.Ed." },
      { n: "Ms. Kiran Bhalla", r: "PRT — Class II", q: "NTT, B.Ed." },
      { n: "Mrs. Asha Goel", r: "PRT — Class I", q: "B.El.Ed." },
    ],
  },
  {
    name: "PET / Sports & Co‑Curricular",
    members: [
      { n: "Mr. Joginder Phogat", r: "Director — Sports", q: "M.P.Ed., NIS Cricket" },
      { n: "Ms. Anu Beniwal", r: "PET — Athletics", q: "M.P.Ed." },
      { n: "Mr. Vikas Singh", r: "Coach — Football", q: "AIFF B Licence" },
      { n: "Mr. Ravi Kumar", r: "Music — Vocal & Instrumental", q: "M.Mus." },
      { n: "Ms. Tanya D'Souza", r: "Theatre & Drama", q: "M.A. Drama, NSD Alumna" },
    ],
  },
];

export const Route = createFileRoute("/faculty")({
  head: () => ({
    meta: [
      { title: "Our Faculty — St. Aurelia International School" },
      { name: "description", content: "180+ qualified teachers and educators across Administration, PGT, TGT, PRT, PET and counselling." },
    ],
  }),
  component: () => (
    <SimplePage eyebrow="Our People" title="The teachers who make this school." description="A faculty of 180+ educators — many with Master's and doctoral degrees, all chosen first for what they bring to the classroom as human beings." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Faculty" }]}>
      <div className="mb-10 flex flex-wrap gap-3">
        <a href="#" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90">
          <Download className="h-4 w-4" /> Full faculty list (PDF)
        </a>
      </div>
      <div className="space-y-14">
        {groups.map((g) => (
          <div key={g.name}>
            <h2 className="font-display text-2xl mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" /> {g.name}
            </h2>
            <GridList
              items={g.members}
              cols={3}
              render={(m) => (
                <div key={m.n} className="rounded-2xl border border-border bg-card p-6 hover-lift">
                  <div className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center font-display">
                    {m.n.split(" ").slice(-2).map(s => s[0]).join("")}
                  </div>
                  <div className="mt-4 font-display text-lg">{m.n}</div>
                  <div className="text-sm text-primary">{m.r}</div>
                  <div className="text-xs text-muted-foreground mt-1">{m.q}</div>
                </div>
              )}
            />
          </div>
        ))}
      </div>
    </SimplePage>
  ),
});

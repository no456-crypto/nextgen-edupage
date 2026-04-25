import { createFileRoute, Link } from "@tanstack/react-router";
import { SimplePage, IconTile } from "@/components/site/SimplePage";
import { BookOpen, Brain, Microscope, Globe2, Compass, Library, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/academics/")({
  head: () => ({ meta: [{ title: "Academics — Saint Mary's" }, { name: "description", content: "Pre‑Nursery to Class XII CBSE curriculum, taught through inquiry, projects and lots of conversation." }] }),
  component: () => (
    <SimplePage eyebrow="Academics" title="A curriculum that makes thinking visible." description="We follow the CBSE framework — and we treat it as a starting point, not a ceiling." breadcrumbs={[{ label: "Home", to: "/" }, { label: "Academics" }]}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        <IconTile icon={BookOpen} title="Primary (I–V)" description="Foundational literacy and numeracy through play, story and project work." />
        <IconTile icon={Brain} title="Secondary (VI–X)" description="Deepening subject expertise with inquiry, lab work and discussion." />
        <IconTile icon={Globe2} title="Senior Secondary (XI–XII)" description="Three streams — Science, Commerce, Humanities — with university‑style seminars." />
        <IconTile icon={Microscope} title="Eleven Laboratories" description="Physics, Chemistry, Biology, Robotics, Maths Lab, Junior Science, three computer labs and more." />
        <IconTile icon={Library} title="Library & Research" description="12,000+ titles, JSTOR access, dedicated research mentors for senior students." />
        <IconTile icon={Compass} title="Guidance & Counselling" description="Full‑time counsellors and a structured careers programme from Class IX." />
      </div>
      <div className="rounded-2xl bg-gradient-emerald text-cream p-8 lg:p-10 flex flex-col lg:flex-row gap-6 lg:items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-gold mb-2">Explore further</div>
          <h2 className="font-display text-2xl lg:text-3xl">Dive into our learning environment</h2>
        </div>
        <Link to="/academics/environment" className="inline-flex items-center gap-2 rounded-full bg-cream text-ink px-6 py-3 text-sm font-medium hover:bg-gold transition-colors">
          See how we teach <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </SimplePage>
  ),
});

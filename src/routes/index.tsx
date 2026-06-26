import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, BookOpen, Calendar, Download, FileText,
  GraduationCap, Trophy, Users, Sparkles, Building2,
  Microscope, Palette, Music2, Heart, Award, ChevronRight,
  Bot, Cpu, Rocket, ShieldCheck,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { FeatureCard } from "@/components/site/FeatureCard";
import { SectionTitle } from "@/components/site/SectionTitle";
import { cn } from "@/lib/utils";

import heroImg from "@/assets/campus-building.jpg";
import classroomImg from "@/assets/students-classroom.jpg";
import scienceImg from "@/assets/science-lab.jpg";
import sportsImg from "@/assets/sports.jpg";
import libraryImg from "@/assets/library.jpg";
import culturalImg from "@/assets/cultural.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saint Mary's School — Hisar | CBSE Co‑Ed" },
      {
        name: "description",
        content:
          "A modern CBSE co‑educational school in Hisar nurturing curiosity, character and leadership. Admissions open for 2025–26. Apply online today.",
      },
      { property: "og:title", content: "Saint Mary's School — Hisar" },
      { property: "og:description", content: "Where curious minds grow into confident leaders." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

const announcements = [
  "Admissions open for Session 2025–26 — Apply online today",
  "Annual Sports Meet · 14–16 December 2025",
  "Class XII Pre‑Board Date Sheet released",
  "Saint Mary's ranked among Top 10 schools in Haryana — EducationWorld 2024",
  "Inter‑school Robotics Championship · 22 January 2026",
];

function Home() {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <SiteLayout>
      {/* CINEMATIC HERO — luxury university */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col overflow-hidden bg-ink">
        {/* Full-bleed campus photo with parallax + slow zoom */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${scrollY * 0.35}px, 0)` }}
        >
          <img
            src={heroImg}
            alt="Saint Mary's School campus"
            className="absolute inset-0 h-[115%] w-full object-cover scale-105 animate-blur-in"
          />
          {/* Cinematic overlays for legibility */}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/85" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.55)_70%,rgba(0,0,0,0.92)_100%)]" />
        </div>


        {/* Center headline */}
        <div className="relative flex-1 mx-auto w-full max-w-7xl px-4 lg:px-8 flex items-center justify-center text-center">
          <div className="text-cream">
            <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-cream/70 animate-fade-in">
              <span className="h-px w-10 bg-primary/70" />
              Est. 1998 · Hisar
              <span className="h-px w-10 bg-primary/70" />
            </div>
            <h1 className="mt-10 font-display font-medium text-white text-[clamp(3.5rem,12vw,10rem)] leading-[0.88] tracking-[-0.045em] animate-fade-up">
              SHAPING<br />
              FUTURE<br />
              <span className="text-primary italic">LEADERS</span>
            </h1>
            <div className="mt-12 flex flex-wrap justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Link
                to="/admissions/apply"
                className="group relative inline-flex items-center gap-3 bg-white text-ink px-9 py-4 text-[13px] font-medium tracking-[0.18em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_70px_-10px_rgba(99,115,51,0.6)] hover:-translate-y-0.5"
              >
                <span>Begin Admission</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 border border-white/40 backdrop-blur-md bg-white/[0.04] px-9 py-4 text-[13px] font-medium tracking-[0.18em] uppercase text-white hover:bg-white hover:text-ink hover:border-white transition-all duration-500 hover:-translate-y-0.5"
              >
                <span>Discover Saint Mary's</span>
                <ChevronRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom statistics — editorial luxury */}
        <div className="relative border-t border-white/[0.08] backdrop-blur-2xl bg-gradient-to-b from-black/40 via-black/55 to-black/75">
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {[
                { v: "2500", suffix: "+", l: "Students", n: "01" },
                { v: "98", suffix: "%", l: "Success", n: "02" },
                { v: "27", suffix: "+", l: "Years", n: "03" },
                { v: "150", suffix: "+", l: "Faculty", n: "04" },
              ].map((s, i) => (
                <div
                  key={s.l}
                  className={cn(
                    "group relative py-10 lg:py-14 px-5 lg:px-8 text-white overflow-hidden transition-all duration-700",
                    i !== 0 && "md:border-l border-white/[0.08]",
                    (i === 1 || i === 3) && "border-l",
                    (i === 2 || i === 3) && "border-t md:border-t-0",
                  )}
                >
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-primary/0 via-primary/[0.08] to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative">
                    <div className="text-[10px] font-mono tracking-[0.3em] text-white/30 mb-4">— {s.n}</div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-5xl lg:text-6xl xl:text-7xl tracking-[-0.04em] leading-none font-light bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent">
                        {s.v}
                      </span>
                      <span className="font-display text-2xl lg:text-3xl text-primary/90 font-light">{s.suffix}</span>
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      <span className="h-px w-6 bg-primary/60 transition-all duration-500 group-hover:w-10 group-hover:bg-primary" />
                      <span className="text-[10px] uppercase tracking-[0.35em] text-white/70 font-medium">{s.l}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Announcement marquee */}
        <div className="relative border-t border-white/10 bg-primary/95 text-primary-foreground overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap py-3">
            {[...announcements, ...announcements].map((a, i) => (
              <span key={i} className="inline-flex items-center gap-3 mx-8 text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>



      {/* QUICK ACCESS */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Quick Access"
              title="Everything parents and students need"
              description="One‑click shortcuts to the resources you visit most."
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard icon={Users} title="Student Corner" description="Notices, study resources, achievements and student services in one place." to="/news" />
            <FeatureCard icon={Download} title="Downloads" description="Forms, circulars, syllabus, booklists and reports — ready to download." to="/downloads" />
            <FeatureCard icon={FileText} title="Important Information" description="Admission procedure, fee structure, transfer certificate and policies." to="/admissions/procedure" />
            <FeatureCard icon={Calendar} title="Exam Date Sheet" description="Latest examination schedules for Pre‑Board, Term and Annual exams." to="/date-sheet" />
            <FeatureCard icon={Trophy} title="Results" description="Board and class‑wise result publications, toppers and pass percentages." to="/results" />
            <FeatureCard icon={GraduationCap} title="Apply for Admission" description="Begin your child's Saint Mary's journey — fill the online application." to="/admissions/apply" />
          </div>
        </div>
      </section>

      {/* FUTURE-READY / AI SECTION */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-ink text-cream">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div aria-hidden className="glow-orb animate-pulse-glow h-96 w-96 top-10 left-1/2 -translate-x-1/2 bg-primary/50" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold mb-6">
              <Cpu className="h-3 w-3" /> Future-Ready Learning
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight">
              An <em className="not-italic text-gold">AI-powered</em> campus, built for tomorrow's leaders.
            </h2>
            <p className="mt-5 text-lg text-cream/75 max-w-2xl">
              From a 24/7 AI admissions counsellor to robotics labs and immersive learning — Saint Mary's prepares students for the careers of 2030 and beyond.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { i: Bot, t: "AI Admissions Counsellor", d: "Get instant answers about fees, classes & process — anytime." },
              { i: Rocket, t: "Robotics & STEM Labs", d: "Hands-on AI, IoT, drones and 3D printing from Class VI." },
              { i: Cpu, t: "Smart Classrooms", d: "Interactive panels, adaptive learning and AR-powered lessons." },
              { i: ShieldCheck, t: "Safe Digital Campus", d: "Biometric attendance, RFID gates and parent-app updates." },
            ].map((f) => (
              <div key={f.t} className="group rounded-2xl border border-cream/10 bg-cream/[0.03] backdrop-blur p-6 hover:border-gold/40 hover:bg-cream/[0.06] transition">
                <div className="h-11 w-11 rounded-xl bg-gradient-emerald grid place-items-center shadow-glow group-hover:scale-110 transition">
                  <f.i className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="mt-5 font-display text-xl">{f.t}</div>
                <p className="mt-2 text-sm text-cream/70">{f.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link to="/admissions/apply" className="inline-flex items-center gap-2 rounded-full bg-gold text-gold-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition shadow-glow whitespace-nowrap">
              Reserve a Seat for 2025–26 <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link to="/academics" className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-6 py-3 text-sm font-medium hover:border-gold hover:text-gold transition">
              Explore Curriculum
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS / Why us */}
      <section className="py-20 lg:py-28 bg-gradient-cream">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <SectionTitle
                eyebrow="Why Saint Mary's"
                title="A school designed around how children actually learn."
                description="We blend academic rigour with creativity, character and care — so every learner finds their path."
              />
              <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-primary font-medium underline-grow">
                Read our story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {[
                { icon: Microscope, t: "Inquiry‑led Academics", d: "STEM, humanities and languages taught through real‑world inquiry." },
                { icon: Palette, t: "Creativity at the Core", d: "Visual art, theatre, design and digital media in every child's day." },
                { icon: Heart, t: "Wellbeing First", d: "Counsellors, mentors and a culture that prizes kindness." },
                { icon: Award, t: "Proven Outcomes", d: "100% Class XII pass rate · 31 board distinctions in 2024." },
              ].map((x) => (
                <FeatureCard key={x.t} icon={x.icon} title={x.t} description={x.d} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAMPUS LIFE GALLERY */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionTitle eyebrow="Campus Life" title="Inside our day." description="Glimpses of learning, play and discovery on campus." />
            <Link to="/gallery" className="inline-flex items-center gap-2 text-primary font-medium underline-grow">
              View full gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {[
              { src: classroomImg, t: "Classrooms", d: "Where ideas take shape" },
              { src: scienceImg, t: "Science Labs", d: "Hands‑on discovery" },
              { src: libraryImg, t: "The Library", d: "12,000+ titles" },
              { src: sportsImg, t: "Sports", d: "14 disciplines, 6 houses" },
            ].map((c, i) => (
              <div key={c.t} className={`group relative overflow-hidden rounded-2xl shadow-soft ${i === 0 ? "row-span-2 col-span-2 lg:col-span-2 lg:row-span-2 aspect-square" : "aspect-[4/5]"}`}>
                <img src={c.src} alt={c.t} loading="lazy" width={1280} height={960} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-cream">
                  <div className="text-xs uppercase tracking-widest text-gold">{c.d}</div>
                  <div className="font-display text-xl mt-1">{c.t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS + ANNOUNCEMENTS */}
      <section className="py-20 lg:py-28 bg-gradient-cream">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <SectionTitle eyebrow="What's happening" title="Upcoming events" />
              <div className="mt-10 space-y-4">
                {[
                  { d: "14", m: "Dec", t: "Annual Sports Meet 2025", p: "Main Ground · 8:00 AM" },
                  { d: "22", m: "Jan", t: "Inter‑school Robotics Championship", p: "Tech Block · All Day" },
                  { d: "08", m: "Feb", t: "Founders' Day & Cultural Evening", p: "Auditorium · 5:30 PM" },
                  { d: "21", m: "Feb", t: "Career Counselling Summit (Class XI–XII)", p: "Senior Block · 10:00 AM" },
                ].map((e) => (
                  <Link to="/news" key={e.t} className="group flex gap-5 rounded-2xl bg-card border border-border p-5 hover-lift">
                    <div className="shrink-0 w-16 text-center rounded-xl bg-primary-soft text-primary py-2">
                      <div className="font-display text-2xl leading-none">{e.d}</div>
                      <div className="text-[10px] uppercase tracking-widest mt-1">{e.m}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-display text-lg group-hover:text-primary transition-colors">{e.t}</div>
                      <div className="text-sm text-muted-foreground mt-1">{e.p}</div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground self-center group-hover:translate-x-1 group-hover:text-primary transition-all" />
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <SectionTitle eyebrow="Notice Board" title="Latest updates" />
              <div className="mt-10 rounded-2xl bg-card border border-border overflow-hidden">
                {[
                  { t: "Class XII Pre‑Board Date Sheet", d: "2 days ago" },
                  { t: "Winter Vacation Notice — 24 Dec to 4 Jan", d: "5 days ago" },
                  { t: "Parent Teacher Meeting — Class VI–VIII", d: "1 week ago" },
                  { t: "Updated booklist for Session 2025–26", d: "2 weeks ago" },
                  { t: "Scholarship results announced", d: "3 weeks ago" },
                ].map((n) => (
                  <Link to="/news" key={n.t} className="block px-5 py-4 border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <div className="text-sm font-medium leading-snug">{n.t}</div>
                    <div className="text-xs text-muted-foreground mt-1">{n.d}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPAL */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="rounded-3xl bg-gradient-emerald text-cream p-10 lg:p-14 relative overflow-hidden shadow-glow">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
            <div className="relative">
              <div className="text-xs uppercase tracking-[0.2em] text-gold mb-4">From the Principal</div>
              <p className="font-display text-2xl md:text-3xl lg:text-4xl leading-snug text-balance max-w-3xl">
                "Education is not the filling of a pail, but the lighting of a fire. At Saint Mary's, we tend that fire — patiently, joyfully — every single day."
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-cream/20 grid place-items-center font-display text-lg">
                  Dr
                </div>
                <div>
                  <div className="font-medium">Dr. Anjali Sharma</div>
                  <div className="text-sm text-cream/70">Principal · Saint Mary's School</div>
                </div>
                <Link to="/about/principal" className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:underline">
                  Read full message <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center rounded-3xl border border-border bg-card p-8 lg:p-14 shadow-soft">
            <div>
              <SectionTitle eyebrow="Admissions Open" title="Begin your child's Saint Mary's journey." description="Applications for Pre‑Nursery to Class XI are now open for the 2025–26 session." />
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/admissions/apply" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-all hover:shadow-glow whitespace-nowrap">
                  Apply Online <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <Link to="/admissions/procedure" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary hover:text-primary">
                  View Procedure
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <img src={culturalImg} alt="Students" loading="lazy" width={1280} height={960} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Visit info */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-border bg-card p-6">
              <Building2 className="h-5 w-5 text-primary mb-3" />
              <div className="font-display text-lg">Visit Campus</div>
              <p className="text-sm text-muted-foreground mt-1">Schedule a guided tour of our 22‑acre campus, by appointment.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <BookOpen className="h-5 w-5 text-primary mb-3" />
              <div className="font-display text-lg">Prospectus</div>
              <p className="text-sm text-muted-foreground mt-1">Download the school prospectus and curriculum guide for 2025–26.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <Music2 className="h-5 w-5 text-primary mb-3" />
              <div className="font-display text-lg">Talk to us</div>
              <p className="text-sm text-muted-foreground mt-1">Speak to our admissions team — we'd love to answer your questions.</p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

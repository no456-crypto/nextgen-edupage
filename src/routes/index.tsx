import { createFileRoute, Link } from "@tanstack/react-router";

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
import musicImg from "@/assets/gallery/BH3A6995.jpg.asset.json";
import tripImg from "@/assets/gallery/122.jpg.asset.json";
import culturalDanceImg from "@/assets/gallery/2024-4.jpg.asset.json";
import heritageImg from "@/assets/gallery/120.jpg_.asset.json";
import readingImg from "@/assets/gallery/BH3A6907.jpg.asset.json";
import principalPhoto from "@/assets/principal.jpeg.asset.json";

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
  return (
    <SiteLayout>
      {/* ARCHITECTURAL HERO — dimensional school image frame */}
      <section className="relative min-h-screen flex flex-col overflow-hidden bg-cream pt-28 pb-16 lg:pt-32 lg:pb-24">
        {/* Atmospheric depth blurs */}
        <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-primary/12 blur-3xl opacity-70 animate-pulse-glow" />
          <div className="absolute -bottom-24 -right-24 w-[520px] h-[520px] rounded-full bg-gold/18 blur-3xl opacity-70 animate-pulse-glow" style={{ animationDelay: "3s" }} />
        </div>

        {/* Dimensional framed hero — slightly darker beige than the background */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 lg:px-8 flex-1 flex items-center">
          <div className="w-full bg-secondary rounded-[36px] lg:rounded-[48px] p-3 md:p-5 lg:p-6 shadow-[0_48px_100px_-24px_rgba(99,115,51,0.20)] border-2 border-cream">
            {/* Image stage */}
            <div className="relative h-[55vh] md:h-[60vh] lg:h-[600px] w-full overflow-hidden rounded-[24px] lg:rounded-[32px] group">
              <img
                src={heroImg}
                alt="Saint Mary's School campus"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105 animate-blur-in"
              />
              {/* Dark overlays for legibility — darker image */}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-ink/88 via-ink/50 to-ink/15" />
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.65)_0%,transparent_60%)]" />

              {/* Floating glass badge — dark glass over the image */}
              <div className="absolute top-6 right-6 z-20 hidden lg:block">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl max-w-[260px] transform hover:rotate-2 transition-transform duration-500">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl font-display text-white">2500+</span>
                    <span className="text-sm font-semibold text-gold">Students</span>
                  </div>
                  <div className="h-1 w-10 bg-gold mb-3" />
                  <p className="text-sm text-cream/90 leading-snug">A thriving CBSE co‑ed community in the heart of Hisar.</p>
                </div>
              </div>

              {/* Headline */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-16">
                <div className="max-w-2xl text-cream">
                  <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-cream/85 animate-fade-in text-shadow">
                    <span className="h-px w-10 bg-white/90" />
                    Est. 1998 · Hisar
                    <span className="h-px w-10 bg-white/90" />
                  </div>
                  <h1 className="mt-6 md:mt-8 font-display font-medium text-white text-[clamp(2.4rem,8vw,7rem)] leading-[0.88] tracking-[-0.045em] animate-fade-up text-shadow-xl">
                    SHAPING<br />
                    FUTURE<br />
                    <span className="text-primary italic text-shadow-xl">LEADERS</span>
                  </h1>
                  <div className="mt-6 md:mt-8 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.3s" }}>
                    <Link
                      to="/admissions/apply"
                      className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-xs font-medium tracking-wide hover:bg-primary/90 transition-all duration-300 shadow-glow"
                    >
                      Begin Admission
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-2 rounded-full border border-white/30 backdrop-blur-md px-5 py-2.5 text-xs font-medium tracking-wide text-white hover:border-primary hover:text-primary transition-all duration-300"
                    >
                      Discover Saint Mary's
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Offset stat panel — a little darker beige, pops out over the image */}
            <div className="relative z-20 -mt-10 md:-mt-12 mx-auto w-full max-w-3xl">
              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 lg:gap-12 bg-secondary px-6 md:px-10 lg:px-12 py-5 md:py-6 rounded-[28px] shadow-soft border border-border">
                {[
                  { v: "2500+", l: "Students" },
                  { v: "98%", l: "Success" },
                  { v: "27+", l: "Years" },
                  { v: "150+", l: "Faculty" },
                ].map((s, i) => (
                  <div key={s.l} className="flex flex-col items-center text-center min-w-[80px]">
                    <div className="font-display text-2xl md:text-3xl lg:text-4xl tracking-tight text-ink">{s.v}</div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Announcement marquee */}
        <div className="relative z-10 mt-12 border-t border-primary/20 bg-primary/95 text-primary-foreground overflow-hidden">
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
      <section className="relative py-20 lg:py-28 overflow-hidden bg-ink text-white">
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
            <p className="mt-5 text-lg text-white/90 max-w-2xl text-shadow">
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
              <div key={f.t} className="group rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur p-6 hover:border-gold/40 hover:bg-white/[0.06] transition">
                <div className="h-11 w-11 rounded-xl bg-gradient-emerald grid place-items-center shadow-glow group-hover:scale-110 transition">
                  <f.i className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="mt-5 font-display text-xl text-white text-shadow">{f.t}</div>
                <p className="mt-2 text-sm text-white/90">{f.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link to="/admissions/apply" className="inline-flex items-center gap-2 rounded-full bg-gold text-gold-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition shadow-glow whitespace-nowrap">
              Reserve a Seat for 2025–26 <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link to="/academics" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:border-gold hover:text-gold transition">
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

          {/* Photo collage */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5">
            {[
              { src: readingImg.url, t: "Academic Focus", d: "Students immersed in learning" },
              { src: culturalImg, t: "Creative Expression", d: "Art, music & cultural events" },
              { src: tripImg.url, t: "Field Experiences", d: "Learning beyond four walls" },
              { src: musicImg.url, t: "Music Practice", d: "Harmonium & keyboard sessions" },
            ].map((c) => (
              <div key={c.t} className="group relative overflow-hidden rounded-2xl shadow-soft aspect-[4/3]">
                <img src={c.src} alt={c.t} loading="lazy" width={800} height={600} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-cream">
                  <div className="text-[10px] uppercase tracking-widest text-gold">{c.d}</div>
                  <div className="font-display text-base mt-0.5">{c.t}</div>
                </div>
              </div>
            ))}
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
              { src: musicImg.url, t: "Music & Arts", d: "Harmonium, keyboard & more" },
              { src: tripImg.url, t: "Adventure Trips", d: "Learning beyond the classroom" },
              { src: culturalDanceImg.url, t: "Cultural Events", d: "Folk dance & celebrations" },
              { src: heritageImg.url, t: "Heritage Walks", d: "History comes alive" },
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
                <img
                  src={principalPhoto.url}
                  alt="Mrs. Shailly Mehta, Principal"
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-gold/60"
                />
                <div>
                  <div className="font-medium">Shaily Mehta</div>
                  <div className="text-sm text-cream/85">Principal · Saint Mary's School</div>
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
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={heroImg} alt="Visit Campus" loading="lazy" width={800} height={450} className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <Building2 className="h-5 w-5 text-primary mb-3" />
                <div className="font-display text-lg">Visit Campus</div>
                <p className="text-sm text-muted-foreground mt-1">Schedule a guided tour of our 22‑acre campus, by appointment.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={libraryImg} alt="Prospectus" loading="lazy" width={800} height={450} className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <BookOpen className="h-5 w-5 text-primary mb-3" />
                <div className="font-display text-lg">Prospectus</div>
                <p className="text-sm text-muted-foreground mt-1">Download the school prospectus and curriculum guide for 2025–26.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={musicImg.url} alt="Talk to us" loading="lazy" width={800} height={450} className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <Music2 className="h-5 w-5 text-primary mb-3" />
                <div className="font-display text-lg">Talk to us</div>
                <p className="text-sm text-muted-foreground mt-1">Speak to our admissions team — we'd love to answer your questions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

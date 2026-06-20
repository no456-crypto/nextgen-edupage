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
  return (
    <SiteLayout>
      {/* CINEMATIC HERO */}
      <section className="relative min-h-screen flex flex-col overflow-hidden bg-ink">
        {/* Background image + luxury overlays */}
        <img
          src={heroImg}
          alt="Saint Mary's School campus, Hisar"
          className="absolute inset-0 h-full w-full object-cover opacity-60 scale-105 animate-blur-in"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
        <div aria-hidden className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[120px] animate-float" />
        <div aria-hidden className="absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-gold/10 blur-[120px] animate-float" style={{ animationDelay: "3s" }} />

        <div className="relative flex-1 mx-auto w-full max-w-7xl px-4 lg:px-8 pt-32 lg:pt-40 pb-16 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: editorial copy */}
          <div className="lg:col-span-7 text-cream">
            <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-primary/90 animate-fade-in">
              <span className="h-px w-10 bg-primary/60" />
              Excellence Since 1998
            </div>
            <h1 className="mt-8 font-display font-medium text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] tracking-[-0.04em] animate-fade-up">
              SHAPING<br />
              <span className="italic text-primary">FUTURE</span><br />
              LEADERS
            </h1>
            <p className="mt-8 max-w-xl text-base lg:text-lg text-cream/70 leading-relaxed animate-fade-up" style={{ animationDelay: "0.15s" }}>
              A premium educational experience focused on academic excellence, innovation,
              leadership and holistic growth — preparing every child for life beyond school.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-cream text-ink px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Explore Campus
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/admissions/apply"
                className="group inline-flex items-center gap-3 rounded-full border border-cream/25 backdrop-blur-md px-7 py-3.5 text-sm font-medium tracking-wide text-cream hover:border-primary hover:text-primary transition-all duration-300"
              >
                Admissions Open
                <Sparkles className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right: floating glass card */}
          <div className="lg:col-span-5 lg:pl-8 animate-fade-up" style={{ animationDelay: "0.45s" }}>
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
              <div aria-hidden className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-gold/10 pointer-events-none" />
              <div className="relative">
                <div className="text-[10px] uppercase tracking-[0.3em] text-primary/90 mb-6">At a glance</div>
                <ul className="divide-y divide-white/10">
                  {[
                    { l: "School Ranking", v: "Top 10 Haryana" },
                    { l: "Board Results", v: "100% Class XII" },
                    { l: "Years of Excellence", v: "27+ Years" },
                    { l: "Student Success Rate", v: "98%" },
                  ].map((r) => (
                    <li key={r.l} className="flex items-center justify-between py-4">
                      <span className="text-sm text-cream/65">{r.l}</span>
                      <span className="font-display text-lg text-cream">{r.v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom statistics bar */}
        <div className="relative border-t border-white/10 backdrop-blur-md bg-ink/40">
          <div className="mx-auto max-w-7xl px-4 lg:px-8 grid grid-cols-2 md:grid-cols-4">
            {[
              { v: "2500+", l: "Students" },
              { v: "100%", l: "Board Results" },
              { v: "25+", l: "Years" },
              { v: "150+", l: "Faculty" },
            ].map((s, i) => (
              <div
                key={s.l}
                className={cn(
                  "py-6 lg:py-8 px-4 text-cream",
                  i !== 0 && "md:border-l border-white/10",
                  i === 1 && "border-l md:border-l",
                  i === 2 && "border-t md:border-t-0 md:border-l",
                  i === 3 && "border-t md:border-t-0 md:border-l border-white/10"
                )}
              >
                <div className="font-display text-3xl lg:text-4xl tracking-tight">{s.v}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-cream/55">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Announcement marquee (kept) */}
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

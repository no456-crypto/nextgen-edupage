import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, GraduationCap, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { SmartSearch } from "./SmartSearch";

type NavItem = {
  label: string;
  to?: string;
  children?: { label: string; to: string }[];
};

const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "About",
    children: [
      { label: "Overview", to: "/about" },
      { label: "Vision & Mission", to: "/about/vision" },
      { label: "Aims", to: "/about/aims" },
      { label: "Chairman's Message", to: "/about/chairman" },
      { label: "Director's Message", to: "/about/director" },
      { label: "Principal's Message", to: "/about/principal" },
      { label: "Management", to: "/about/management" },
      { label: "Academic Excellence", to: "/about/excellence" },
      { label: "Annual Report", to: "/about/annual-report" },
    ],
  },
  {
    label: "Academics",
    children: [
      { label: "Overview", to: "/academics" },
      { label: "Learning Environment", to: "/academics/environment" },
      { label: "Primary", to: "/academics/primary" },
      { label: "Secondary", to: "/academics/secondary" },
      { label: "Senior Secondary", to: "/academics/senior-secondary" },
      { label: "Guidance & Counselling", to: "/academics/counselling" },
      { label: "Book List", to: "/academics/book-list" },
    ],
  },
  {
    label: "Admissions",
    children: [
      { label: "Apply Online", to: "/admissions/apply" },
      { label: "Procedure", to: "/admissions/procedure" },
      { label: "Fee Structure", to: "/admissions/fees" },
      { label: "FAQs", to: "/admissions/faqs" },
      { label: "Transfer Certificate", to: "/admissions/tc" },
    ],
  },
  { label: "Faculty", to: "/faculty" },
  {
    label: "Co-Curricular",
    children: [
      { label: "Clubs", to: "/co-curricular/clubs" },
      { label: "Art & Music", to: "/co-curricular/art-music" },
      { label: "Sports", to: "/co-curricular/sports" },
      { label: "Special Assembly", to: "/co-curricular/assembly" },
      { label: "NCC / NSS", to: "/co-curricular/ncc-nss" },
      { label: "Trips & Excursions", to: "/co-curricular/trips" },
      { label: "House System", to: "/co-curricular/houses" },
    ],
  },
  {
    label: "More",
    children: [
      { label: "Activities", to: "/activities" },
      { label: "News & Events", to: "/news" },
      { label: "Results", to: "/results" },
      { label: "Date Sheet", to: "/date-sheet" },
      { label: "Gallery", to: "/gallery" },
      { label: "Downloads", to: "/downloads" },
      { label: "Mandatory Disclosure", to: "/disclosure" },
      { label: "Careers", to: "/careers" },
    ],
  },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-[0_1px_0_0_hsl(var(--border)/0.4)]"
          : "bg-background/40 backdrop-blur-md"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex h-12 lg:h-14 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <div className="h-7 w-7 rounded-lg bg-gradient-emerald grid place-items-center shadow-soft group-hover:scale-105 transition-transform">
              <GraduationCap className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <div className="leading-none flex items-baseline gap-1.5">
              <span className="font-display text-base tracking-tight">Saint Mary's</span>
              <span className="hidden sm:inline text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Int'l School
              </span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5">
            {NAV.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                {item.to ? (
                  <Link
                    to={item.to}
                    className="px-2.5 py-1.5 text-[13px] font-medium text-foreground/75 hover:text-primary transition-colors rounded-md"
                    activeProps={{ className: "text-primary" }}
                    activeOptions={{ exact: item.to === "/" }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button className="px-2.5 py-1.5 text-[13px] font-medium text-foreground/75 hover:text-primary transition-colors rounded-md inline-flex items-center gap-0.5">
                    {item.label}
                    <ChevronDown className="h-3 w-3 opacity-60" />
                  </button>
                )}
                {item.children && openMenu === item.label && (
                  <div className="absolute top-full left-0 pt-2 animate-fade-in">
                    <div className="min-w-56 rounded-xl bg-card/95 backdrop-blur-xl border border-border shadow-glow p-1.5">
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          className="block rounded-lg px-3 py-1.5 text-[13px] text-foreground/85 hover:bg-primary-soft hover:text-primary transition-colors"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center justify-center h-8 w-8 md:w-auto md:px-3 md:gap-2 rounded-full border border-border/70 bg-background/60 text-xs text-muted-foreground hover:text-foreground hover:bg-background transition"
              aria-label="Search"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Search</span>
            </button>
            <Link
              to="/admissions/apply"
              className="hidden sm:inline-flex items-center rounded-full bg-primary text-primary-foreground px-4 py-1.5 text-[13px] font-medium hover:bg-primary/90 transition-all hover:shadow-glow whitespace-nowrap"
            >
              Apply Online
            </Link>
            <button
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-muted"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden pb-6 max-h-[80vh] overflow-y-auto animate-fade-in">
            <div className="space-y-1">
              {NAV.map((item) =>
                item.children ? (
                  <details key={item.label} className="group">
                    <summary className="flex items-center justify-between px-3 py-2.5 text-sm font-medium cursor-pointer rounded-lg hover:bg-muted">
                      {item.label}
                      <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="pl-4 space-y-0.5 py-1">
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-primary"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to!}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </div>
      {searchOpen && <SmartSearch onClose={() => setSearchOpen(false)} />}
    </header>
  );
}

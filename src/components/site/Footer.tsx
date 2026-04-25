import { Link } from "@tanstack/react-router";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-ink text-cream/90 mt-32">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-gradient-emerald grid place-items-center">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display text-xl text-cream">St. Aurelia</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-cream/60">
                  International School
                </div>
              </div>
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-cream/70 max-w-sm">
              Nurturing curious minds, compassionate hearts, and confident leaders since 1998.
              A CBSE‑affiliated co‑educational institution in Hisar, Haryana.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="h-9 w-9 rounded-full border border-cream/20 grid place-items-center hover:bg-gold hover:text-gold-foreground hover:border-gold transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-cream text-sm font-semibold mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-cream/70">
              <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-gold">Academics</Link></li>
              <li><Link to="/faculty" className="hover:text-gold">Faculty</Link></li>
              <li><Link to="/co-curricular/clubs" className="hover:text-gold">Co‑Curricular</Link></li>
              <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-cream text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-cream/70">
              <li><Link to="/admissions/apply" className="hover:text-gold">Apply Online</Link></li>
              <li><Link to="/admissions/fees" className="hover:text-gold">Fee Structure</Link></li>
              <li><Link to="/results" className="hover:text-gold">Results</Link></li>
              <li><Link to="/date-sheet" className="hover:text-gold">Date Sheet</Link></li>
              <li><Link to="/downloads" className="hover:text-gold">Downloads</Link></li>
              <li><Link to="/careers" className="hover:text-gold">Careers</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-cream text-sm font-semibold mb-4">Reach Us</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                <span>Sector 14, Civil Lines, Hisar, Haryana 125001, India</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                <span>+91 1662 234 567 · +91 98123 45678</span>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                <span>info@staurelia.edu.in</span>
              </li>
            </ul>
            <div className="mt-6 rounded-xl bg-cream/5 border border-cream/10 p-4">
              <div className="text-xs uppercase tracking-widest text-gold mb-1">School Hours</div>
              <div className="text-sm">Mon – Sat · 7:45 AM – 2:30 PM</div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-cream/50">
          <div>© {new Date().getFullYear()} St. Aurelia International School. All rights reserved.</div>
          <div className="flex gap-5">
            <Link to="/disclosure" className="hover:text-gold">Mandatory Disclosure</Link>
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

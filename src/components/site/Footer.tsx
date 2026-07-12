import { Link } from "@tanstack/react-router";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-ink text-gold/90 mt-32">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-gradient-emerald grid place-items-center">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display text-xl text-gold">St. Mary's School</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-gold/60">
                  Hisar · CBSE
                </div>
              </div>
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-gold/85 max-w-sm">
              A CBSE co‑educational school on Tosham Road, Hisar — developing intellectual curiosity
              and personal growth through Humanities, Science and Commerce streams under NEP guidelines.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/775351295910252?ref=embed_page", label: "Facebook" },
                { Icon: Instagram, href: "https://www.instagram.com/st.marysschoolhisar", label: "Instagram" },
                { Icon: Youtube, href: "https://www.youtube.com/@st.marysschoolhisar6670", label: "YouTube" },
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-9 w-9 rounded-full border border-cream/20 grid place-items-center hover:bg-gold hover:text-gold-foreground hover:border-gold transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-gold text-sm font-semibold mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-gold/85">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-white">Academics</Link></li>
              <li><Link to="/faculty" className="hover:text-white">Faculty</Link></li>
              <li><Link to="/co-curricular/clubs" className="hover:text-white">Co‑Curricular</Link></li>
              <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-gold text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-gold/85">
              <li><Link to="/admissions/apply" className="hover:text-white">Apply Online</Link></li>
              <li><Link to="/admissions/fees" className="hover:text-white">Fee Structure</Link></li>
              <li><Link to="/results" className="hover:text-white">Results</Link></li>
              <li><Link to="/date-sheet" className="hover:text-white">Date Sheet</Link></li>
              <li><Link to="/downloads" className="hover:text-white">Downloads</Link></li>
              <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-cream text-sm font-semibold mb-4">Reach Us</h4>
            <ul className="space-y-3 text-sm text-cream/85">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                <span>Tosham Road, Hisar — 125 005, Haryana, India</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                <a href="tel:+918607777930" className="hover:text-gold">8607777930 · 8607777931 · 8295052282</a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" />
                <a href="mailto:stmary9hsr.hr@gmail.com" className="hover:text-gold break-all">stmary9hsr.hr@gmail.com</a>
              </li>
            </ul>
            <div className="mt-6 rounded-xl bg-gold/5 border border-gold/10 p-4">
              <div className="text-xs uppercase tracking-widest text-gold mb-1">School Hours</div>
              <div className="text-sm">Mon – Sat · 7:45 AM – 2:30 PM</div>
            </div>
          </div>
        </div>

          <div className="mt-12 pt-6 border-t border-gold/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-gold/70">
            <div>© {new Date().getFullYear()} St. Mary's School, Hisar. All rights reserved.</div>
            <div className="flex gap-5">
              <Link to="/disclosure" className="hover:text-white">Mandatory Disclosure</Link>
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
            </div>
          </div>
      </div>
    </footer>
  );
}

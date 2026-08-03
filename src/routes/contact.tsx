import { createFileRoute } from "@tanstack/react-router";
import { SimplePage, Prose } from "@/components/site/SimplePage";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us · St. Mary's School, Hisar" },
      { name: "description", content: "Get in touch with St. Mary's School, Tosham Road, Hisar. Phone, email, address and school hours." },
      { property: "og:title", content: "Contact Us · St. Mary's School, Hisar" },
      { property: "og:description", content: "Get in touch with St. Mary's School, Tosham Road, Hisar." },
    ],
  }),
  component: () => (
    <SimplePage
      eyebrow="Reach Out"
      title="Contact Us"
      description="We are happy to answer your questions about admissions, academics and school life."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
    >
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <Prose>
            <h2>St. Mary's School</h2>
            <p>
              A CBSE co-educational institution committed to nurturing academic excellence and personal growth. 
              Reach us by phone, email or visit the campus during school hours.
            </p>
          </Prose>

          <div className="mt-8 grid sm:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-border bg-card p-6 hover-lift">
              <div className="h-11 w-11 rounded-lg bg-primary-soft text-primary grid place-items-center mb-4">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="font-display text-lg">Address</div>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                St. Mary's School<br />
                Tosham Road, Hisar - 125 005<br />
                Haryana, India
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=St.+Mary's+School+Tosham+Road+Hisar"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
              >
                Open in Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 hover-lift">
              <div className="h-11 w-11 rounded-lg bg-primary-soft text-primary grid place-items-center mb-4">
                <Phone className="h-5 w-5" />
              </div>
              <div className="font-display text-lg">Telephone</div>
              <p className="text-sm text-muted-foreground mt-1.5">
                <a href="tel:+918607777930" className="hover:text-primary transition-colors">8607777930</a><br />
                <a href="tel:+918607777931" className="hover:text-primary transition-colors">8607777931</a><br />
                <a href="tel:+918295052282" className="hover:text-primary transition-colors">8295052282</a>
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 hover-lift sm:col-span-2">
              <div className="h-11 w-11 rounded-lg bg-primary-soft text-primary grid place-items-center mb-4">
                <Mail className="h-5 w-5" />
              </div>
              <div className="font-display text-lg">Email</div>
              <p className="text-sm text-muted-foreground mt-1.5">
                <a href="mailto:stmary9hsr.hr@gmail.com" className="hover:text-primary transition-colors">
                  stmary9hsr.hr@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-border bg-card p-6 sticky top-24">
            <div className="h-11 w-11 rounded-lg bg-gold/15 text-gold grid place-items-center mb-4">
              <Clock className="h-5 w-5" />
            </div>
            <div className="font-display text-lg">School Hours</div>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex justify-between">
                <span>Monday – Saturday</span>
                <span className="font-medium text-foreground">7:20 AM – 2:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="font-medium text-foreground">Closed</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground leading-relaxed">
              For admission enquiries, fee details or to schedule a campus visit, please call during school hours or write to us.
            </div>
          </div>
        </div>
      </div>
    </SimplePage>
  ),
});

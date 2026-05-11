import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ChatWidget } from "./ChatWidget";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pb-20 sm:pb-0">{children}</main>
      <Footer />
      <ChatWidget />
      {/* Sticky mobile Apply CTA — drives registrations */}
      <Link
        to="/admissions/apply"
        className="sm:hidden fixed bottom-4 left-4 right-20 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium shadow-glow hover:bg-primary/90 transition"
      >
        Apply Online for 2025–26 <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

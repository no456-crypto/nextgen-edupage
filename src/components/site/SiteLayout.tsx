import { useRouterState } from "@tanstack/react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ChatWidget } from "./ChatWidget";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen flex flex-col">
      <div className="w-full bg-primary text-primary-foreground text-center text-xs sm:text-sm py-2 px-4 font-medium tracking-wide">
        This website is made by <span className="font-display font-semibold">Aditya</span>, a student of Saint Mary's School.
      </div>
      <Header />
      <main key={pathname} className="flex-1 animate-macos-open [transform-origin:50%_30%] will-change-transform">
        {children}
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

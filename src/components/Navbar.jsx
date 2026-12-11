import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0B0D]/85 backdrop-blur-xl border-b border-[#D4AF37]/15 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-[#F5EFE6] focus:outline-none"
        >
          <span className="h-9 w-9 rounded-lg bg-[#16161B] border border-[#D4AF37]/40 flex items-center justify-center font-serif text-lg font-semibold text-[#E8C766] group-hover:border-[#E8C766] group-hover:bg-[#D4AF37]/10 transition-colors">
            {PROFILE.initials}
          </span>
          <span className="font-semibold tracking-tight text-sm sm:text-base">
            {PROFILE.name}
            <span className="text-[#D4AF37]">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[#D6CBB8]/80 hover:text-[#E8C766] transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E8C766] transition-colors shadow-[0_0_24px_-6px_rgba(212,175,55,0.55)]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg border border-[#D4AF37]/25 bg-[#15151A] text-[#F5EFE6] hover:border-[#D4AF37]/60"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-2 mx-5 rounded-2xl charcoal-card p-4 flex flex-col gap-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#F5EFE6] hover:bg-[#D4AF37]/10 hover:text-[#E8C766] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-[#D4AF37] text-[#0B0B0D]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </header>
  );
}

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-grid-gold"
    >
      {/* Subtle radial gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#D4AF37]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[360px] rounded-full bg-[#C49A2C]/8 blur-[130px]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left column: Intro & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#151519]/90 text-xs font-medium text-[#E8C766]">
            <span className="h-2 w-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#9A9284]">
              {PROFILE.role} • {PROFILE.location}
            </p>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#F5EFE6]">
              Hi, I&apos;m{" "}
              <span className="gold-gradient-text">{PROFILE.name}</span>.
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#D6CBB8] leading-snug">
              Crafting full-stack web apps &amp; privacy-first AI experiences.
            </p>
          </div>

          <p className="text-base sm:text-lg text-[#D6CBB8]/85 leading-relaxed max-w-2xl">
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4AF37] text-[#0B0B0D] font-semibold text-sm hover:bg-[#E8C766] transition-all shadow-[0_10px_30px_-10px_rgba(212,175,55,0.6)]"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#D4AF37]/35 bg-[#15151A] text-[#F5EFE6] hover:border-[#E8C766] hover:text-[#E8C766] transition-colors text-sm font-medium cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#E8C766]" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#D4AF37]" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-3 text-sm text-[#9A9284]">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#E8C766] transition-colors"
            >
              <GitHubIcon className="w-4 h-4 text-[#D4AF37]" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#E8C766] transition-colors"
            >
              <LinkedInIcon className="w-4 h-4 text-[#D4AF37]" />
              <span>LinkedIn</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-[#D6CBB8]/80">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </div>

        {/* Right column: Editorial Charcoal & Gold Developer Card */}
        <div className="lg:col-span-5">
          <div className="charcoal-card rounded-3xl p-6 sm:p-7 relative overflow-hidden animate-float-slow">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

            <div className="flex items-center justify-between pb-5 border-b border-[#D4AF37]/15">
              <div className="flex items-center gap-2.5">
                <span className="h-10 w-10 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#E8C766]">
                  <Terminal className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-[#9A9284]">
                    Developer Profile
                  </p>
                  <p className="text-sm font-semibold text-[#F5EFE6]">
                    BCA &apos;28 • HRIT University
                  </p>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </div>

            <div className="grid grid-cols-2 gap-3.5 py-6">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#0D0D10]/90 border border-[#F5EFE6]/8 p-4 hover:border-[#D4AF37]/35 transition-colors"
                >
                  <p className="text-2xl font-bold gold-gradient-text font-mono">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#9A9284] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#0D0D10]/90 border border-[#D4AF37]/15 p-4 space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF37]">
                Core Focus
              </p>
              <p className="text-sm text-[#D6CBB8] leading-relaxed">
                Next.js, React, Node.js, MongoDB &amp; FastAPI — shipping
                production-optimized apps with AI-powered workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

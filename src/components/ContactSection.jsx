import { useState } from "react";
import { Mail, Send, MapPin, Copy, Check } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "../data/portfolioData";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Anuj,\n\n${message || "I checked out your portfolio and would love to connect!"}\n\nBest,\n${name || "Name"}\n${email ? `Reply-to: ${email}` : ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-[#D4AF37]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37] mb-2">
                05 / Connect
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5EFE6]">
                Let&apos;s build something{" "}
                <span className="font-serif italic font-semibold text-[#E8C766]">
                  remarkable
                </span>
                .
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#D6CBB8]/85 leading-relaxed">
              Looking for a web developer intern, full-stack builder, or
              hackathon collaborator? Reach out directly via email or drop a
              quick note using the form.
            </p>

            <div className="space-y-3 pt-2">
              <div className="charcoal-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-10 w-10 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#E8C766] shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#9A9284]">
                      Direct Email
                    </p>
                    <p className="text-sm font-medium text-[#F5EFE6] truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border border-[#D4AF37]/30 text-[#E8C766] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="charcoal-card rounded-2xl p-4 flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#E8C766] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#9A9284]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#F5EFE6]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full charcoal-card text-xs font-semibold text-[#F5EFE6] hover:text-[#E8C766]"
              >
                <GitHubIcon className="w-4 h-4 text-[#D4AF37]" />
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full charcoal-card text-xs font-semibold text-[#F5EFE6] hover:text-[#E8C766]"
              >
                <LinkedInIcon className="w-4 h-4 text-[#D4AF37]" />
                LinkedIn
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 charcoal-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-mono uppercase tracking-wider text-[#D6CBB8]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-[#0B0B0D] border border-[#F5EFE6]/12 px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#9A9284]/60 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-mono uppercase tracking-wider text-[#D6CBB8]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[#0B0B0D] border border-[#F5EFE6]/12 px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#9A9284]/60 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-mono uppercase tracking-wider text-[#D6CBB8]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project, internship role, or collaboration idea..."
                className="w-full rounded-xl bg-[#0B0B0D] border border-[#F5EFE6]/12 px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#9A9284]/60 focus:outline-none focus:border-[#D4AF37] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D4AF37] text-[#0B0B0D] font-semibold text-sm hover:bg-[#E8C766] transition-colors shadow-[0_10px_28px_-10px_rgba(212,175,55,0.55)] cursor-pointer"
            >
              <span>Send via Email Client</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        <footer className="mt-20 pt-8 border-t border-[#D4AF37]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9A9284]">
          <p>
            {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p className="font-mono">
            {PROFILE.role} • {PROFILE.location}
          </p>
        </footer>
      </div>
    </section>
  );
}

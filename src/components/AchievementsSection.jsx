import { Trophy, Code, Flame, Award, BadgeCheck } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATES } from "../data/portfolioData";

const ICONS = [Trophy, Trophy, Code, Flame];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="py-24 border-t border-[#D4AF37]/10 bg-[#0E0E11]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37] mb-2">
            04 / Milestones &amp; Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5EFE6]">
            Hackathons,{" "}
            <span className="font-serif italic font-semibold text-[#E8C766]">
              Certifications
            </span>{" "}
            &amp; Achievements
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length] || Award;
            return (
              <div
                key={item.title}
                className="charcoal-card rounded-3xl p-6 sm:p-7 flex gap-4 items-start"
              >
                <span className="h-11 w-11 shrink-0 rounded-2xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#E8C766]">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#D4AF37]">
                    {item.tag}
                  </p>
                  <h3 className="text-lg font-bold text-[#F5EFE6]">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#E8C766]/90">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-[#D6CBB8]/80 leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 space-y-4">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.credentialId}
              className="charcoal-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <span className="h-12 w-12 shrink-0 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#E8C766]">
                  <BadgeCheck className="w-6 h-6" />
                </span>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#D4AF37]">
                      Certificate of Completion • {cert.issuer}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#0B0B0D] border border-[#D4AF37]/30 text-[#E8C766]">
                      ID: {cert.credentialId}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#F5EFE6]">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-[#D6CBB8]/90">
                    Issued by {cert.issuer} • Signed by {cert.mentor}
                  </p>
                  <p className="text-sm text-[#D6CBB8]/80 leading-relaxed pt-1 max-w-3xl">
                    {cert.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-[#0B0B0D] border border-[#F5EFE6]/10 text-[#E6DCCB]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

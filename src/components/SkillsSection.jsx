import { Code2, Layers, Cpu, Wrench, Sparkles } from "lucide-react";
import { SKILL_GROUPS } from "../data/portfolioData";

const GROUP_ICONS = [Code2, Layers, Wrench, Cpu, Sparkles];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 border-t border-[#D4AF37]/10 bg-[#0E0E11]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37] mb-2">
              02 / Arsenal
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5EFE6]">
              Technical{" "}
              <span className="font-serif italic font-semibold text-[#E8C766]">
                Skills
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#9A9284] max-w-md">
            Full-stack web technologies paired with applied machine learning,
            browser vision, and modern AI developer tooling.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <div
                key={group.title}
                className={`charcoal-card rounded-3xl p-6 space-y-4 transition-transform duration-300 hover:-translate-y-1 ${
                  idx === 1 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#E8C766]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-base text-[#F5EFE6]">
                      {group.title}
                    </h3>
                    <p className="text-xs text-[#9A9284]">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#0B0B0D] border border-[#F5EFE6]/10 text-[#E6DCCB] hover:border-[#D4AF37]/50 hover:text-[#E8C766] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ArrowUpRight, FolderGit2, Sparkles, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

const FILTERS = ["All", "Full-Stack", "AI & ML"];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 border-t border-[#D4AF37]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37] mb-2">
              03 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5EFE6]">
              Featured{" "}
              <span className="font-serif italic font-semibold text-[#E8C766]">
                Projects
              </span>
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-full bg-[#141418] border border-[#D4AF37]/20 self-start">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#D4AF37] text-[#0B0B0D] shadow-sm"
                      : "text-[#D6CBB8]/80 hover:text-[#E8C766]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {filtered.map((project, index) => (
            <article
              key={project.id}
              className="charcoal-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#D4AF37]/12 border border-[#D4AF37]/30 text-[#E8C766]">
                    <Sparkles className="w-3 h-3" />
                    {project.badge}
                  </span>
                  <span className="font-mono text-xs text-[#9A9284]">
                    0{index + 1} • {project.year}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F5EFE6] leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#D6CBB8]/85 mt-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0B0B0D]/80 border border-[#D4AF37]/20 px-4 py-2.5 text-xs font-mono text-[#E8C766]">
                  Impact: {project.impact}
                </div>

                <ul className="space-y-2 pt-1">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D6CBB8]/80 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5 pt-4 border-t border-[#F5EFE6]/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#0B0B0D] border border-[#F5EFE6]/10 text-[#D6CBB8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#1B1B21] border border-[#D4AF37]/35 text-[#F5EFE6] hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition-colors"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                      <span>Source / GitHub</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E8C766] transition-colors"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { GraduationCap, Award, MapPin, Calendar } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 border-t border-[#D4AF37]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37] mb-2">
            01 / Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5EFE6]">
            About &amp;{" "}
            <span className="font-serif italic font-semibold text-[#E8C766]">
              Education
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 charcoal-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#E8C766]">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span>Engineering Mindset</span>
              </div>
              <h3 className="text-xl font-semibold text-[#F5EFE6]">
                Building practical products from Ghaziabad for real users.
              </h3>
              <p className="text-sm sm:text-base text-[#D6CBB8]/85 leading-relaxed">
                I specialize in modern web development across the MERN stack,
                Next.js, and Python FastAPI backends. Whether optimizing initial
                frontend bundle sizes down to ~45 kB or running client-side OCR
                and PII redaction inside a Chrome extension, I care deeply about
                clean architecture, speed, and reliability.
              </p>
            </div>

            <div className="pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between text-xs text-[#9A9284] font-mono">
              <span>FOCUS: FULL-STACK &amp; AI WEB</span>
              <span className="text-[#D4AF37]">● ACTIVE</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="charcoal-card rounded-3xl p-6 sm:p-8 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="h-11 w-11 shrink-0 rounded-2xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#E8C766]">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#F5EFE6]">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-[#E8C766] mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-[#9A9284]">
                    <span className="inline-flex items-center gap-1.5 text-[#D6CBB8]">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-[#F5EFE6]/8">
                  {edu.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#D6CBB8]/85 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

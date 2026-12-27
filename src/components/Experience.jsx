import { Briefcase, GraduationCap, Award, Download, Plus } from 'lucide-react';
import { experience, certifications, personal } from '../data/portfolio';

const typeConfig = {
  work:      { Icon: Briefcase,     label: 'Professional' },
  education: { Icon: GraduationCap, label: 'Education' },
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="reveal grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-end mb-14 lg:mb-20">
          <div>
            <span className="eyebrow mb-5 block">Background</span>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#0E1F38] tracking-tight leading-[1.08] text-balance">
              Experience &<br /> <span className="serif-italic text-[#18A9CF]">education.</span>
            </h2>
          </div>
          <div className="lg:pb-2 max-w-lg">
            <p className="text-[16px] text-[#334663] leading-relaxed text-pretty">
              A grounded path through computer science, analytics, and the practical side of modern data work.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14">

          {/* Timeline */}
          <div>
            <div className="relative pl-8">
              {/* Vertical rail */}
              <div className="timeline-rail" />

              <ul className="space-y-8">
                {experience.map((item, idx) => {
                  const { Icon, label } = typeConfig[item.type] || typeConfig.work;
                  return (
                    <li
                      key={item.id}
                      className="reveal relative"
                      style={{ transitionDelay: `${idx * 90}ms` }}
                    >
                      {/* Marker */}
                      <div className="absolute -left-8 top-5 flex items-center">
                        <div className="w-6 h-6 rounded-full bg-white border-2 border-[#18A9CF] flex items-center justify-center shadow-[0_0_0_4px_white]">
                          <Icon size={11} className="text-[#0F8FB3]" strokeWidth={2.4} />
                        </div>
                      </div>

                      <article className="card card-hover p-6 lg:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F8FB3]">
                                {label}
                              </span>
                              <span className="w-1 h-1 rounded-full bg-[#DCE6F2]" />
                              <span className="text-[11.5px] font-mono text-[#6B7A94]">{item.period}</span>
                            </div>
                            <h3 className="font-display text-[20px] font-semibold text-[#0E1F38] leading-snug tracking-tight">
                              {item.title}
                            </h3>
                            <p className="text-[14px] text-[#0F8FB3] font-medium mt-1">{item.organisation}</p>
                          </div>
                        </div>
                        <p className="text-[14.5px] text-[#334663] leading-relaxed mb-4">{item.description}</p>
                        {item.tech.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#E5EDF7]">
                            {item.tech.map((t) => (
                              <span key={t} className="chip">{t}</span>
                            ))}
                          </div>
                        )}
                      </article>
                    </li>
                  );
                })}

                {/* "Add more" placeholder */}
                <li className="reveal relative">
                  <div className="absolute -left-8 top-5 flex items-center">
                    <div className="w-6 h-6 rounded-full bg-white border-2 border-dashed border-[#CBDDF0] flex items-center justify-center">
                      <Plus size={10} className="text-[#CBDDF0]" strokeWidth={2.5} />
                    </div>
                  </div>
                  <div className="border border-dashed border-[#DCE6F2] rounded-xl p-5 text-center bg-[#F5F8FB]/50">
                    <p className="text-[13px] text-[#6B7A94]">
                      Add more roles in{' '}
                      <code className="bg-white border border-[#E5EDF7] px-1.5 py-0.5 rounded text-[11.5px] font-mono text-[#102C55]">
                        src/data/portfolio.js
                      </code>
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Resume CTA */}
            <div className="reveal mt-10">
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full sm:w-auto"
              >
                <Download size={15} strokeWidth={2.4} />
                Download resume
              </a>
              <p className="text-[12px] text-[#6B7A94] mt-3">
                Save your PDF at <code className="font-mono text-[11.5px]">public/resume-maira-nawaz.pdf</code>
              </p>
            </div>
          </div>

          {/* Certifications side */}
          <aside className="reveal-right space-y-6">
            <div>
              <h3 className="text-[15px] font-semibold text-[#0E1F38] tracking-tight mb-4 flex items-center gap-2">
                <Award size={16} className="text-[#0F8FB3]" />
                Certifications
              </h3>

              <ul className="space-y-3">
                {certifications.map((cert, i) => (
                  <li
                    key={cert.id}
                    className="group card card-hover p-4 flex items-center gap-4"
                    style={{ transitionDelay: `${i * 70}ms` }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#EAF8FC] border border-[#D5EAF2] flex items-center justify-center shrink-0 group-hover:bg-[#18A9CF] transition-colors">
                      <Award size={16} className="text-[#0F8FB3] group-hover:text-white transition-colors" strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-[#0E1F38] text-[13.5px] leading-snug truncate">{cert.name}</h4>
                      <p className="text-[#6B7A94] text-[12px] mt-0.5 truncate">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-[11.5px] text-[#334663] bg-[#F5F8FB] border border-[#E5EDF7] px-2 py-1 rounded shrink-0">
                      {cert.year}
                    </span>
                  </li>
                ))}

                {/* Add placeholder */}
                <li className="border border-dashed border-[#DCE6F2] rounded-xl p-4 text-center">
                  <p className="text-[12px] text-[#6B7A94]">Add certifications in portfolio.js</p>
                </li>
              </ul>
            </div>

            {/* Focus areas card */}
            <div className="bg-[#102C55] rounded-xl p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-dots-dark opacity-70" />
              <div className="relative">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7CD1E8] mb-5">Primary focus</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Analytics & BI',          years: '3+ years' },
                    { label: 'Data Engineering',        years: '2+ years' },
                    { label: 'AI & Generative AI',      years: '1+ year'  },
                  ].map(({ label, years }) => (
                    <div key={label} className="flex items-center justify-between pb-4 border-b border-white/10 last:border-0 last:pb-0">
                      <span className="text-[13.5px] text-white font-medium">{label}</span>
                      <span className="font-mono text-[11.5px] text-[#7CD1E8]">{years}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

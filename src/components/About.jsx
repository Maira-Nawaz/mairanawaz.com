import { MapPin, ArrowUpRight, Download, Check } from 'lucide-react';
import { UpworkIcon } from './icons/SocialIcons';
import { personal, aboutMe } from '../data/portfolio';

export default function About() {
  const quickFacts = [
    { k: 'Based in',   v: personal.location },
    { k: 'Focus',      v: 'Data · BI · AI' },
    { k: 'Working',    v: 'Remote, globally' },
    { k: 'Experience', v: '2+ years professional' },
  ];

  return (
    <section id="about" className="relative py-16 lg:py-20 bg-[#F5F8FB] overflow-hidden">
      {/* Accent */}
      <div className="absolute top-0 right-0 w-[380px] h-[380px] rounded-full bg-white blur-3xl opacity-80 pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-10">

        {/* Section heading row */}
        <div className="reveal grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16 items-end mb-10 lg:mb-14">
          <div>
            <span className="eyebrow mb-5 block">About</span>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#0E1F38] tracking-tight leading-[1.08] text-balance">
              The person behind<br /> the <span className="serif-italic text-[#18A9CF]">data.</span>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="text-[17px] text-[#334663] leading-relaxed text-pretty">
              {aboutMe.paragraphs[0]}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-14 items-start">

          {/* Left — compact portrait + facts */}
          <div className="reveal-left">
            <div className="relative group max-w-[320px] mx-auto lg:mx-0">
              {/* Decorative frame */}
              <div className="absolute -inset-3 bg-gradient-to-br from-[#EAF8FC] to-transparent rounded-[20px] -z-10 pointer-events-none" aria-hidden="true" />

              {/* Portrait — slightly less tall than before */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#102C55] shadow-[0_24px_50px_-20px_rgba(16,44,85,0.4)]">
                <img
                  src="/maira-portrait.jpg"
                  alt="Maira Nawaz, Data & AI Professional"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{ objectPosition: '50% 12%', transform: 'scale(1.35)', transformOrigin: '50% 15%' }}
                />
                {/* Subtle gradients */}
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#102C55]/25 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#102C55]/35 to-transparent pointer-events-none" />

                {/* Corner accents */}
                <div className="absolute top-3 left-3 w-8 h-8 border-t border-l border-white/40 rounded-tl-lg pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-8 h-8 border-b border-r border-white/40 rounded-br-lg pointer-events-none" />

                {/* Availability */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/25 rounded-full px-2.5 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7CD1E8] animate-pulse" />
                  <span className="text-[10px] font-semibold text-white tracking-wide">Available</span>
                </div>
              </div>

              {/* Location badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl px-4 py-2.5 shadow-[0_12px_28px_-10px_rgba(16,44,85,0.22)] border border-[#E5EDF7] flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#EAF8FC] flex items-center justify-center">
                  <MapPin size={14} className="text-[#18A9CF]" strokeWidth={2.4} />
                </div>
                <div className="leading-tight">
                  <p className="text-[9.5px] text-[#6B7A94] uppercase tracking-wider font-semibold">Based in</p>
                  <p className="text-xs font-semibold text-[#102C55]">{personal.location}</p>
                </div>
              </div>
            </div>

            {/* Quick facts */}
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 pt-6 border-t border-[#DCE6F2] max-w-[320px] mx-auto lg:mx-0">
              {quickFacts.map(({ k, v }) => (
                <div key={k}>
                  <dt className="text-[10.5px] text-[#6B7A94] uppercase tracking-[0.15em] font-semibold mb-1.5">{k}</dt>
                  <dd className="text-[13.5px] text-[#0E1F38] font-medium leading-snug">{v}</dd>
                </div>
              ))}
            </dl>

            {/* Upwork availability badge */}
            <a
              href={personal.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-[#E5EDF7] hover:border-[#C9E8F1] hover:bg-[#EAF8FC]/40 transition-all max-w-[320px] mx-auto lg:mx-0"
            >
              <div className="w-8 h-8 rounded-lg bg-[#EAF8FC] border border-[#C9E8F1] flex items-center justify-center shrink-0 text-[#0F8FB3]">
                <UpworkIcon size={14} />
              </div>
              <div className="flex-1 min-w-0 leading-tight">
                <p className="text-[12px] font-semibold text-[#0E1F38]">Hireable on Upwork</p>
                <p className="text-[11px] text-[#6B7A94]">View my freelance profile</p>
              </div>
              <ArrowUpRight
                size={13}
                strokeWidth={2.4}
                className="text-[#CBDDF0] group-hover:text-[#18A9CF] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0"
              />
            </a>
          </div>

          {/* Right — bio + business outcomes + CTAs */}
          <div className="reveal-right">
            <div className="space-y-6 text-[16.5px] text-[#334663] leading-[1.75]">
              {aboutMe.paragraphs.slice(1).map((p, i) => (
                <p key={i} className="text-pretty">{p}</p>
              ))}
            </div>

            {/* Business outcomes — concrete offer */}
            {aboutMe.businessOutcomes && (
              <div className="mt-10 pt-8 border-t border-[#DCE6F2]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B7A94] mb-4">How I help teams</p>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {aboutMe.businessOutcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#334663]">
                      <span className="mt-1 shrink-0 w-4 h-4 rounded-full bg-[#EAF8FC] border border-[#C9E8F1] flex items-center justify-center">
                        <Check size={10} className="text-[#0F8FB3]" strokeWidth={3} />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA */}
            <div className="mt-10 pt-8 border-t border-[#DCE6F2] flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn btn-primary group"
              >
                See my work
                <ArrowUpRight size={15} strokeWidth={2.4} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Download size={15} strokeWidth={2.2} />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

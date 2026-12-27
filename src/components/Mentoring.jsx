import { ArrowUpRight, Check, Users, Star } from 'lucide-react';
import { mentoring } from '../data/portfolio';

export default function Mentoring() {
  return (
    <section id="mentoring" className="py-16 lg:py-24 bg-[#F5F8FB] relative overflow-hidden">
      <div className="absolute top-20 left-[-5%] w-[400px] h-[400px] rounded-full bg-[#EAF8FC] blur-3xl opacity-50 pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="reveal mb-10 lg:mb-14">
          <span className="eyebrow mb-5 block">Mentoring</span>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#0E1F38] tracking-tight leading-[1.08] text-balance max-w-3xl">
            {mentoring.headline.split(' ').slice(0, -1).join(' ')} <span className="serif-italic text-[#18A9CF]">{mentoring.headline.split(' ').slice(-1)[0]}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-start">

          {/* Left — philosophy + impact + testimonial */}
          <div className="reveal-left">
            <p className="font-display text-[22px] lg:text-[24px] leading-[1.45] text-[#0E1F38] text-pretty mb-8 max-w-xl">
              {mentoring.philosophy}
            </p>

            {/* Impact strip — verified mentoring metrics */}
            {mentoring.impact && (
              <div className="mb-10 pt-6 border-t border-[#DCE6F2]">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B7A94]">Verified impact</p>
                </div>
                <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-5">
                  {mentoring.impact.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-2xl sm:text-[28px] lg:text-[32px] font-semibold text-[#102C55] tracking-tight leading-none mb-2">
                        {m.value}
                      </div>
                      <div className="text-[12px] sm:text-[12.5px] font-semibold text-[#0E1F38] leading-tight mb-0.5">
                        {m.label}
                      </div>
                      <div className="text-[11px] text-[#6B7A94] leading-snug hidden sm:block">
                        {m.sub}
                      </div>
                    </div>
                  ))}
                </div>
                {/* Prominent Topmate verification link */}
                <a
                  href={mentoring.topmateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#0F8FB3] hover:text-[#102C55] transition-colors"
                >
                  View all reviews on Topmate
                  <ArrowUpRight size={13} strokeWidth={2.4} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            )}

            {/* Pull-quote from a real mentee */}
            <figure className="relative pt-8 border-t border-[#DCE6F2]">
              <div className="font-display text-5xl leading-none text-[#18A9CF] mb-3 select-none" aria-hidden="true">&ldquo;</div>
              <blockquote className="font-display text-[19px] lg:text-[21px] leading-[1.45] text-[#0E1F38] text-pretty mb-4 max-w-xl">
                Transitioning from a non-data background like Agriculture can be overwhelming, but Maira made the journey feel doable instead of scary. I'm walking away with much more confidence and a clear sense of direction.
              </blockquote>
              <figcaption className="flex items-center gap-3 text-[12.5px]">
                <span className="font-semibold text-[#0E1F38]">Muhammad Zeeshan</span>
                <span className="w-1 h-1 rounded-full bg-[#CBDDF0]" />
                <span className="text-[#6B7A94]">career switcher · Agriculture → Data</span>
              </figcaption>
            </figure>
          </div>

          {/* Right — CTA card (natural height, no stretch) */}
          <div className="reveal-right">
            <div className="relative bg-[#102C55] rounded-2xl p-8 lg:p-9 overflow-hidden lg:sticky lg:top-28">
              <div className="absolute inset-0 bg-dots-dark opacity-70" />
              <div className="absolute top-[-80px] right-[-60px] w-[240px] h-[240px] rounded-full bg-[#18A9CF]/18 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-2 mb-6 flex-wrap">
                  <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-1">
                    <Users size={12} className="text-[#7CD1E8]" strokeWidth={2.4} />
                    <span className="text-[11px] font-semibold text-white tracking-wide uppercase">1:1 Session</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-3 py-1">
                    <Star size={11} className="text-[#7CD1E8] fill-[#7CD1E8]" />
                    <span className="text-[11px] font-semibold text-white tracking-wide">4.8 · 24 ratings</span>
                  </span>
                </div>

                <h3 className="font-display text-3xl lg:text-[32px] font-semibold text-white leading-[1.1] tracking-tight mb-4">
                  Ready to <span className="serif-italic text-[#7CD1E8]">get started?</span>
                </h3>
                <p className="text-[14.5px] text-white/75 leading-relaxed mb-7">
                  Book a session on Topmate. We'll work through your questions, review your projects, or map out your learning path.
                </p>

                <ul className="space-y-2.5 mb-8">
                  {['60-minute focused session', 'Real-project feedback', 'Clear next-step roadmap'].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-white/85">
                      <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-[#18A9CF]/25 border border-[#7CD1E8]/50 flex items-center justify-center">
                        <Check size={10} className="text-[#7CD1E8]" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={mentoring.topmateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-cyan w-full"
                >
                  Book a session
                  <ArrowUpRight size={15} strokeWidth={2.4} />
                </a>
                <p className="text-white/50 text-[11.5px] text-center mt-4">via Topmate · No obligation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

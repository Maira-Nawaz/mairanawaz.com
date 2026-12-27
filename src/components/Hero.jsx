import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { LinkedinIcon, GithubIcon, UpworkIcon } from './icons/SocialIcons';
import { personal, aboutMe } from '../data/portfolio';

/* ─── Dashboard-style visual composition ─────────────────────────────── */
function HeroComposition() {
  return (
    <div className="relative w-[380px] h-[380px]">
      {/* Soft background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[300px] h-[300px] rounded-full bg-[#EAF8FC]/70 blur-2xl" />
        <div className="absolute w-[240px] h-[240px] rounded-full border border-[#C9E8F1]/60" />
      </div>

      {/* Primary metric card — anchor, slightly left */}
      <div
        className="absolute left-2 top-10 w-[230px] bg-white rounded-xl p-4 shadow-[0_24px_60px_-20px_rgba(16,44,85,0.22)] border border-[#E5EDF7] animate-fade-in-up delay-300 z-20"
        style={{ transform: 'rotate(-3deg)' }}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[9.5px] font-semibold text-[#6B7A94] uppercase tracking-wider">Revenue · YTD</span>
          <span className="text-[9.5px] text-[#0F8FB3] font-semibold bg-[#EAF8FC] px-1.5 py-0.5 rounded">+24.6%</span>
        </div>
        <div className="flex items-baseline gap-1 mb-2.5">
          <span className="font-display text-[26px] font-semibold text-[#102C55] tracking-tight leading-none">$1.42</span>
          <span className="text-[11px] text-[#6B7A94] font-medium">M</span>
        </div>
        <svg viewBox="0 0 140 28" className="w-full h-7">
          <defs>
            <linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#18A9CF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#18A9CF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 22 L18 18 L34 20 L50 12 L68 14 L86 8 L104 10 L122 3 L140 2 L140 28 L0 28 Z" fill="url(#sparkFill)" opacity="0.9">
            <animate attributeName="opacity" from="0" to="0.9" dur="1.4s" begin="0.4s" fill="freeze" />
          </path>
          <path
            d="M0 22 L18 18 L34 20 L50 12 L68 14 L86 8 L104 10 L122 3 L140 2"
            fill="none"
            stroke="#18A9CF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="200"
            strokeDashoffset="200"
          >
            <animate attributeName="stroke-dashoffset" from="200" to="0" dur="1.6s" begin="0.4s" fill="freeze" />
          </path>
          <circle cx="140" cy="2" r="2.5" fill="#18A9CF" />
          <circle cx="140" cy="2" r="5" fill="#18A9CF" opacity="0.25">
            <animate attributeName="r" values="4;7;4" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.35;0;0.35" dur="2.2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Bar chart card — overlapping top-right of primary */}
      <div
        className="absolute right-0 top-0 w-[170px] bg-white rounded-xl p-3.5 shadow-[0_18px_40px_-16px_rgba(16,44,85,0.22)] border border-[#E5EDF7] animate-fade-in-up delay-400 z-30"
        style={{ transform: 'rotate(4deg)' }}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[9.5px] font-semibold text-[#6B7A94] uppercase tracking-wider">Segments</span>
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DCE6F2]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#18A9CF]" />
          </div>
        </div>
        <div className="flex items-end justify-between gap-1 h-[52px]">
          {[42, 58, 34, 72, 48, 86, 64].map((h, i) => (
            <div key={i} className="flex-1">
              <div
                className="w-full rounded-t"
                style={{
                  height: `${h}%`,
                  background: i === 5 ? 'linear-gradient(180deg, #18A9CF, #0F8FB3)' : '#EAF8FC',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* AI agent card — bottom-right, overlapping primary */}
      <div
        className="absolute right-0 bottom-12 w-[220px] bg-[#102C55] rounded-xl p-4 shadow-[0_24px_50px_-20px_rgba(16,44,85,0.45)] animate-fade-in-up delay-500 z-30"
        style={{ transform: 'rotate(-2deg)' }}
      >
        <div className="flex items-center gap-2 mb-2.5">
          <div className="w-5 h-5 rounded-md bg-[#18A9CF]/20 flex items-center justify-center">
            <Sparkles size={11} className="text-[#7CD1E8]" strokeWidth={2.4} />
          </div>
          <span className="text-[9.5px] font-semibold text-[#7CD1E8] uppercase tracking-wider">AI Agent</span>
        </div>
        <p className="text-[11px] text-white/80 leading-relaxed mb-2.5">
          Classified <span className="text-white font-medium">142 queries</span> — <span className="text-[#7CD1E8] font-medium">89%</span> auto-routed.
        </p>
        <div className="flex items-center gap-1.5">
          <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#18A9CF] to-[#7CD1E8] rounded-full"
              style={{
                width: '89%',
                animation: 'heroBar 1.6s cubic-bezier(.22,.9,.3,1) 0.6s both',
              }}
            />
          </div>
          <span className="text-[9.5px] text-[#7CD1E8] font-medium">89%</span>
        </div>
      </div>

      {/* Pipeline pill — bottom-left */}
      <div className="absolute left-4 bottom-4 bg-white rounded-full pl-2 pr-3.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(16,44,85,0.22)] border border-[#E5EDF7] flex items-center gap-2 animate-fade-in-up delay-600 z-30">
        <div className="w-5 h-5 rounded-full bg-[#EAF8FC] flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#18A9CF] animate-pulse" />
        </div>
        <span className="text-[10.5px] font-medium text-[#102C55]">ETL · running</span>
      </div>

      {/* Code snippet — middle */}
      <div
        className="absolute left-0 top-[52%] bg-[#0B1F3E] rounded-lg px-2.5 py-1.5 shadow-[0_18px_40px_-16px_rgba(11,31,62,0.4)] animate-fade-in-up delay-400 font-mono z-20"
        style={{ transform: 'rotate(3deg)' }}
      >
        <div className="flex items-center gap-1 mb-1">
          <span className="w-1 h-1 rounded-full bg-[#FF6B6B]/80" />
          <span className="w-1 h-1 rounded-full bg-[#FFD166]/80" />
          <span className="w-1 h-1 rounded-full bg-[#06D6A0]/80" />
        </div>
        <code className="text-[10px] text-[#7CD1E8] leading-tight whitespace-nowrap">
          <span className="text-[#C9E8F1]/60">SELECT</span> churn_rate
        </code>
      </div>
    </div>
  );
}

export default function Hero() {
  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-white pt-24 pb-12 lg:pt-28 lg:pb-14"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" style={{ maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 85%)' }} />
      <div className="absolute inset-0 bg-noise pointer-events-none" />

      {/* Accent orbs */}
      <div className="absolute top-20 right-[-6%] w-[500px] h-[500px] rounded-full bg-[#EAF8FC] blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[420px] h-[420px] rounded-full bg-[#F5F8FB] blur-3xl opacity-70 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-8 items-center">

          {/* Left — text */}
          <div>
            {/* Status */}
            <div className="animate-fade-in">
              <span className="status-dot">Available for freelance · Remote worldwide</span>
            </div>

            {/* Eyebrow */}
            <div className="animate-fade-in-up delay-100 mt-7 mb-5">
              <span className="eyebrow">Data & AI Professional</span>
            </div>

            {/* Headline */}
            <h1 className="animate-fade-in-up delay-200 text-[42px] sm:text-5xl lg:text-[64px] font-semibold text-[#0E1F38] leading-[1.02] tracking-[-0.025em] text-balance mb-6">
              From Data to <span className="serif-italic text-[#18A9CF]">what's next.</span>
            </h1>

            {/* Supporting text */}
            <p className="animate-fade-in-up delay-300 text-[17px] lg:text-lg text-[#334663] leading-relaxed max-w-xl mb-10 text-pretty">
              {personal.heroBio}
            </p>

            {/* CTAs */}
            <div className="animate-fade-in-up delay-400 flex flex-wrap items-center gap-4 mb-12">
              <button onClick={() => scrollToSection('#projects')} className="btn btn-primary group">
                <span>Explore my work</span>
                <ArrowRight size={16} strokeWidth={2.4} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <button onClick={() => scrollToSection('#contact')} className="link-underline">
                Let's connect
                <ArrowRight size={14} strokeWidth={2.4} />
              </button>
            </div>

            {/* Socials + name of me */}
            <div className="animate-fade-in-up delay-500 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-[#6B7A94] uppercase tracking-[0.18em] font-medium">Connect</span>
                <div className="h-px w-8 bg-[#DCE6F2]" />
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-lg border border-[#E5EDF7] text-[#334663] hover:text-[#18A9CF] hover:border-[#C9E8F1] hover:bg-[#EAF8FC] flex items-center justify-center transition-all"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-lg border border-[#E5EDF7] text-[#334663] hover:text-[#18A9CF] hover:border-[#C9E8F1] hover:bg-[#EAF8FC] flex items-center justify-center transition-all"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href={personal.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Upwork"
                  className="w-10 h-10 rounded-lg border border-[#E5EDF7] text-[#334663] hover:text-[#18A9CF] hover:border-[#C9E8F1] hover:bg-[#EAF8FC] flex items-center justify-center transition-all"
                >
                  <UpworkIcon size={16} />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-lg border border-[#E5EDF7] text-[#334663] hover:text-[#18A9CF] hover:border-[#C9E8F1] hover:bg-[#EAF8FC] flex items-center justify-center transition-all"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right — visual composition */}
          <div className="relative hidden lg:flex justify-center items-center animate-fade-in delay-200">
            <HeroComposition />
          </div>
        </div>

        {/* Bottom metrics strip — all values sourced from verified data */}
        <div className="animate-fade-in-up delay-600 mt-14 lg:mt-16 pt-10 border-t border-[#E5EDF7] grid grid-cols-2 md:grid-cols-4 gap-8">
          {aboutMe.stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl lg:text-4xl font-semibold text-[#102C55] tracking-tight mb-1 leading-none">
                {s.value}
              </div>
              <div className="text-[12.5px] text-[#6B7A94] tracking-wide leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

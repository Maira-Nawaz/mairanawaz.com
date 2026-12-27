import { Star, ArrowUpRight } from 'lucide-react';
import { testimonials } from '../data/portfolio';

const platformColors = {
  Upwork:          { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' },
  LinkedIn:        { bg: '#EFF6FF', text: '#1E40AF', border: '#BFDBFE' },
  Topmate:         { bg: '#EAF8FC', text: '#0F8FB3', border: '#C9E8F1' },
  'Direct Client': { bg: '#EEF2FF', text: '#4338CA', border: '#C7D2FE' },
};

function cleanQuote(q) {
  return q.replace(/^\[PLACEHOLDER\]\s*/i, '');
}

function PlatformBadge({ platform }) {
  const p = platformColors[platform] || { bg: '#F5F8FB', text: '#334663', border: '#E5EDF7' };
  return (
    <span
      className="text-[10.5px] font-semibold px-2.5 py-1 rounded-md border uppercase tracking-wider"
      style={{ background: p.bg, color: p.text, borderColor: p.border }}
    >
      {platform}
    </span>
  );
}

function Rating({ n }) {
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#6B7A94]">
      {n.toFixed(1)}
      <span className="flex gap-0.5">
        {Array.from({ length: n }).map((_, i) => (
          <Star key={i} size={10} className="text-[#18A9CF] fill-[#18A9CF]" />
        ))}
      </span>
    </span>
  );
}

function FeaturedTestimonial({ t, index }) {
  return (
    <figure className="reveal relative bg-[#F5F8FB] border border-[#E5EDF7] rounded-2xl p-8 md:p-12 lg:p-16 overflow-hidden">
      {/* Decorative serif quote mark */}
      <div className="absolute top-6 right-8 md:top-10 md:right-14 font-display text-[140px] md:text-[180px] leading-none text-[#DCE6F2] select-none pointer-events-none">
        &rdquo;
      </div>

      {/* Header row */}
      <header className="relative flex items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-[#6B7A94]">0{index + 1}</span>
          <span className="w-8 h-px bg-[#CBDDF0]" />
          <PlatformBadge platform={t.platform} />
        </div>
        <Rating n={t.rating} />
      </header>

      {/* Quote */}
      <blockquote className="relative font-display text-[22px] md:text-[28px] lg:text-[32px] leading-[1.35] tracking-[-0.01em] text-[#0E1F38] text-pretty mb-10 max-w-4xl">
        &ldquo;{cleanQuote(t.quote)}&rdquo;
      </blockquote>

      {/* Attribution */}
      <figcaption className="relative flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#DCE6F2]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#102C55] to-[#18A9CF] flex items-center justify-center text-white text-[15px] font-semibold shrink-0 shadow-[0_8px_18px_-8px_rgba(16,44,85,0.4)]">
            {t.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-[#0E1F38] text-[15px] tracking-tight">{t.name}</p>
            <p className="text-[#6B7A94] text-[12.5px] mt-0.5 leading-snug">{t.designation}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {t.project && (
            <span className="text-[11px] text-[#6B7A94] font-mono bg-white px-2.5 py-1 rounded-md border border-[#E5EDF7]">
              {t.project}
            </span>
          )}
          {t.sourceUrl && (
            <a
              href={t.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#0F8FB3] hover:text-[#102C55] transition-colors"
            >
              View on {t.platform}
              <ArrowUpRight size={12} strokeWidth={2.4} />
            </a>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

function CompactTestimonial({ t, index }) {
  return (
    <figure className="reveal relative bg-white border border-[#E5EDF7] rounded-2xl p-7 lg:p-8 flex flex-col h-full card-hover">
      {/* Header row */}
      <header className="flex items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-[#6B7A94]">0{index + 1}</span>
          <span className="w-6 h-px bg-[#CBDDF0]" />
          <PlatformBadge platform={t.platform} />
        </div>
        <Rating n={t.rating} />
      </header>

      {/* Quote */}
      <blockquote className="font-display text-[18px] lg:text-[19px] leading-[1.45] tracking-[-0.005em] text-[#0E1F38] text-pretty mb-8 flex-1">
        &ldquo;{cleanQuote(t.quote)}&rdquo;
      </blockquote>

      {/* Attribution */}
      <figcaption className="flex items-center gap-3 pt-5 border-t border-[#E5EDF7]">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#102C55] to-[#18A9CF] flex items-center justify-center text-white text-[13px] font-semibold shrink-0 shadow-[0_6px_14px_-6px_rgba(16,44,85,0.35)]">
          {t.name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-[#0E1F38] text-[13.5px] tracking-tight truncate">{t.name}</p>
          <p className="text-[#6B7A94] text-[11.5px] truncate mt-0.5">{t.project || t.designation}</p>
        </div>
        {t.sourceUrl && (
          <a
            href={t.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View on ${t.platform}`}
            className="w-8 h-8 shrink-0 rounded-md flex items-center justify-center text-[#CBDDF0] hover:text-[#18A9CF] hover:bg-[#F5F8FB] transition-all"
          >
            <ArrowUpRight size={14} strokeWidth={2.4} />
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const [featured, ...others] = testimonials;

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">

        {/* Heading — editorial, left-aligned */}
        <div className="reveal grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-end mb-10 lg:mb-14">
          <div>
            <span className="eyebrow mb-5 block">Testimonials</span>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#0E1F38] tracking-tight leading-[1.08] text-balance">
              Kind words from<br /> people I've <span className="serif-italic text-[#18A9CF]">worked with.</span>
            </h2>
          </div>
          <div className="lg:pb-2 max-w-lg">
            <p className="text-[16px] text-[#334663] leading-relaxed text-pretty">
              Direct feedback from clients on delivered work, and from mentees on 1:1 sessions. Each testimonial links to the original review.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[12px]">
              <span className="text-[#6B7A94]">
                <span className="font-semibold text-[#0E1F38]">23</span> written testimonials
              </span>
              <span className="text-[#CBDDF0]">·</span>
              <span className="text-[#6B7A94]">
                <span className="font-semibold text-[#0E1F38]">4.8★</span> avg across <span className="font-semibold text-[#0E1F38]">24</span> ratings on Topmate
              </span>
            </div>
          </div>
        </div>

        {/* Featured */}
        {featured && (
          <div className="mb-5 lg:mb-6">
            <FeaturedTestimonial t={featured} index={0} />
          </div>
        )}

        {/* Secondary grid — 2 cols up to md, wraps naturally */}
        {others.length > 0 && (
          <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
            {others.map((t, i) => (
              <CompactTestimonial key={t.id} t={t} index={i + 1} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

import { BarChart3, Database, Sparkles, Bot } from 'lucide-react';
import { skills } from '../data/portfolio';
import { techIconMap } from './icons/techIconMap';

const headerIconMap = { BarChart3, Database, Sparkles, Bot };

const accents = {
  analytics:   { num: '01', ring: '#D5EAF2', dotBg: '#EAF8FC' },
  engineering: { num: '02', ring: '#CBDDF0', dotBg: '#EEF3FA' },
  genai:       { num: '03', ring: '#C9E8F1', dotBg: '#EAF8FC' },
  agents:      { num: '04', ring: '#C9E8F1', dotBg: '#EAF8FC' },
};

/**
 * Three tiers of visual weight — subtle, no weakness-language in the UI.
 *   core      — solid navy pill (daily tools, deepest hands-on)
 *   practical — standard light pill (used on real projects)
 *   exploring — same light pill + a small cyan dot (currently building on)
 */
function SkillPill({ item }) {
  const Icon = techIconMap[item.iconKey];
  const tier = item.tier || 'practical';

  const base = 'inline-flex items-center gap-1.5 text-[12px] font-medium rounded-md px-2.5 py-1.5 border transition-all duration-200';
  const tierCls = {
    core:      'bg-[#102C55] border-[#102C55] text-white hover:bg-[#0B1F3E]',
    practical: 'bg-[#F5F8FB] border-[#E5EDF7] text-[#334663] hover:bg-[#EAF8FC] hover:border-[#C9E8F1] hover:text-[#0F8FB3]',
    exploring: 'bg-white border-[#E5EDF7] text-[#334663] hover:bg-[#EAF8FC] hover:border-[#C9E8F1] hover:text-[#0F8FB3]',
  }[tier];

  return (
    <li className={`${base} ${tierCls}`} title={item.name}>
      {Icon && <Icon size={13} className="shrink-0" />}
      <span>{item.name}</span>
      {tier === 'exploring' && (
        <span
          className="ml-0.5 w-1.5 h-1.5 rounded-full bg-[#18A9CF]"
          aria-label="currently building on"
        />
      )}
    </li>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="reveal grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-end mb-10 lg:mb-14">
          <div>
            <span className="eyebrow mb-5 block">Capabilities</span>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#0E1F38] tracking-tight leading-[1.08] text-balance">
              A focused toolkit,<br />built from <span className="serif-italic text-[#18A9CF]">real work.</span>
            </h2>
          </div>
          <div className="lg:pb-2 max-w-lg">
            <p className="text-[16px] text-[#334663] leading-relaxed text-pretty">
              Four overlapping domains — practised through 2+ years of client and product work rather than tutorials.
            </p>
          </div>
        </div>

        {/* Skill cards — 4 in a 2x2 grid on desktop */}
        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {skills.map((skill, idx) => {
            const HeaderIcon = headerIconMap[skill.icon] || Database;
            const accent = accents[skill.id] || accents.analytics;
            const coreCount = skill.items.filter((i) => (i.tier || 'practical') === 'core').length;

            return (
              <article
                key={skill.id}
                className="reveal relative card card-hover overflow-hidden p-7 lg:p-8"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {/* Watermark number */}
                <span className="absolute top-6 right-6 font-display text-6xl font-semibold text-[#F0F6FC] leading-none select-none pointer-events-none">
                  {accent.num}
                </span>

                {/* Icon + title row */}
                <div className="relative mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: accent.dotBg, border: `1px solid ${accent.ring}` }}
                  >
                    <HeaderIcon size={20} className="text-[#0F8FB3]" strokeWidth={2} />
                  </div>
                  <h3 className="text-[19px] font-semibold text-[#0E1F38] tracking-tight mb-1.5">
                    {skill.category}
                  </h3>
                  <p className="text-[13.5px] text-[#6B7A94] leading-relaxed">{skill.hint}</p>
                </div>

                {/* Divider */}
                <div className="h-px bg-[#E5EDF7] mb-5" />

                {/* Items with icons */}
                <ul className="flex flex-wrap gap-1.5">
                  {skill.items.map((item) => (
                    <SkillPill key={item.name} item={item} />
                  ))}
                </ul>

                {/* Count footer */}
                <p className="mt-5 text-[11px] text-[#6B7A94] uppercase tracking-wider font-semibold">
                  {skill.items.length} tools
                  {coreCount > 0 && <> · <span className="text-[#102C55]">{coreCount} core</span></>}
                </p>
              </article>
            );
          })}
        </div>

        {/* Subtle legend — positive framing */}
        <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-[11.5px] text-[#6B7A94]">
          <span className="flex items-center gap-2">
            <span className="inline-block w-6 h-3 rounded-sm bg-[#102C55]" />
            <span><span className="font-semibold text-[#0E1F38]">Core</span> — daily tools</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-6 h-3 rounded-sm bg-[#F5F8FB] border border-[#E5EDF7]" />
            <span><span className="font-semibold text-[#0E1F38]">Hands-on</span> — real projects</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-1.5 h-3 rounded-sm bg-white border border-[#E5EDF7]">
              <span className="w-1 h-1 rounded-full bg-[#18A9CF]" />
            </span>
            <span><span className="font-semibold text-[#0E1F38]">Building on</span> — new projects</span>
          </span>
        </div>
      </div>
    </section>
  );
}

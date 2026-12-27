import { Mail, Check, ArrowUpRight, Briefcase, User, Clock } from 'lucide-react';
import { LinkedinIcon, GithubIcon, UpworkIcon } from './icons/SocialIcons';
import { personal } from '../data/portfolio';

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    tagline: 'Best for project enquiries',
    value: personal.email,
    href: `mailto:${personal.email}`,
    external: false,
    primary: true,
  },
  {
    icon: UpworkIcon,
    label: 'Upwork',
    tagline: 'View my freelance profile',
    value: 'Hire me on Upwork',
    href: personal.upwork,
    external: true,
    accent: 'cyan',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    tagline: 'Professional network',
    value: 'Connect with me',
    href: personal.linkedin,
    external: true,
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    tagline: 'Code & experiments',
    value: 'View my work',
    href: personal.github,
    external: true,
  },
];

const businessOfferings = [
  'Business Intelligence',
  'Data Analytics',
  'Data Engineering',
  'Cloud Data Solutions',
  'AI Applications & Agents',
  'Workflow Automation',
];

const individualOfferings = [
  'Freelance technical projects',
  'Technical consulting',
  'Career mentoring',
  'Portfolio & learning guidance',
];

/* ─── Audience panel ───────────────────────────────────────────────── */
function AudiencePanel({ icon: Icon, badge, title, subtitle, items, accent = 'navy' }) {
  const accentCls = accent === 'cyan'
    ? { chip: 'bg-[#EAF8FC] text-[#0F8FB3] border-[#C9E8F1]', iconCls: 'bg-[#EAF8FC] border-[#C9E8F1] text-[#0F8FB3]' }
    : { chip: 'bg-[#EEF3FA] text-[#163A6B] border-[#D7E3F3]', iconCls: 'bg-[#EEF3FA] border-[#D7E3F3] text-[#163A6B]' };
  return (
    <article className="card card-hover p-7 lg:p-8 h-full flex flex-col">
      <header className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${accentCls.iconCls}`}>
          <Icon size={17} strokeWidth={2} />
        </div>
        <div className="min-w-0">
          <span className={`inline-block text-[10px] font-semibold uppercase tracking-[0.18em] px-2 py-0.5 rounded border ${accentCls.chip} mb-1`}>
            {badge}
          </span>
          <h3 className="font-display text-[20px] font-semibold text-[#0E1F38] leading-tight tracking-tight">
            {title}
          </h3>
        </div>
      </header>
      <p className="text-[13.5px] text-[#6B7A94] leading-relaxed mb-5">{subtitle}</p>
      <ul className="space-y-2.5 mt-auto">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#334663]">
            <span className="mt-1 shrink-0 w-4 h-4 rounded-full bg-[#EAF8FC] border border-[#C9E8F1] flex items-center justify-center">
              <Check size={10} className="text-[#0F8FB3]" strokeWidth={3} />
            </span>
            <span className="leading-snug">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ─── Contact-method card ──────────────────────────────────────────── */
function MethodCard({ method }) {
  const { icon: Icon, label, tagline, value, href, external, primary, accent } = method;
  const isCyan = accent === 'cyan';

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`group relative card card-hover p-6 flex flex-col h-full overflow-hidden ${
        primary ? 'bg-[#102C55] border-[#102C55] text-white' : ''
      } ${isCyan ? 'border-[#C9E8F1]' : ''}`}
    >
      {primary && <div className="absolute inset-0 bg-dots-dark opacity-50 pointer-events-none" />}
      {primary && (
        <div className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] rounded-full bg-[#18A9CF]/25 blur-3xl pointer-events-none" />
      )}
      {isCyan && (
        <div className="absolute top-[-40px] right-[-40px] w-[160px] h-[160px] rounded-full bg-[#EAF8FC] blur-2xl pointer-events-none" />
      )}

      <div className="relative flex items-start justify-between mb-5">
        <div
          className={`w-11 h-11 rounded-xl border flex items-center justify-center ${
            primary
              ? 'bg-white/15 border-white/25 text-white'
              : 'bg-[#EAF8FC] border-[#C9E8F1] text-[#0F8FB3]'
          }`}
        >
          <Icon size={17} strokeWidth={2} />
        </div>
        <ArrowUpRight
          size={16}
          strokeWidth={2.4}
          className={`transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
            primary ? 'text-[#7CD1E8]' : 'text-[#CBDDF0] group-hover:text-[#18A9CF]'
          }`}
        />
      </div>

      <div className="relative flex flex-col flex-1">
        <p
          className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] mb-1.5 ${
            primary ? 'text-[#7CD1E8]' : isCyan ? 'text-[#0F8FB3]' : 'text-[#6B7A94]'
          }`}
        >
          {label}
        </p>
        <p
          className={`font-display text-[18px] lg:text-[19px] font-semibold tracking-tight leading-tight mb-2 break-words ${
            primary ? 'text-white' : 'text-[#0E1F38]'
          }`}
        >
          {value}
        </p>
        <p className={`text-[12.5px] leading-snug ${primary ? 'text-white/85' : 'text-[#6B7A94]'}`}>
          {tagline}
        </p>
      </div>
    </a>
  );
}

/* ─── Section ──────────────────────────────────────────────────────── */
export default function Contact() {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F5F8FB] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white blur-3xl opacity-60 pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="reveal max-w-3xl mx-auto text-center mb-10 lg:mb-14">
          <span className="eyebrow center mb-5">Contact</span>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#0E1F38] tracking-tight leading-[1.08] text-balance mb-5">
            Have a Data or AI Challenge?<br />
            <span className="serif-italic text-[#18A9CF]">Let's solve it together.</span>
          </h2>
          <p className="text-[16.5px] text-[#334663] leading-relaxed text-pretty">
            Helping businesses turn complex data into actionable insights, reliable data systems and practical AI solutions.
          </p>
        </div>

        {/* Audience panels */}
        <div className="reveal grid md:grid-cols-2 gap-5 lg:gap-6 mb-10 lg:mb-14">
          <AudiencePanel
            icon={Briefcase}
            badge="For Businesses"
            title="Work directly with me, from discovery to delivery."
            subtitle="Direct collaboration with me — no account manager layers, no agency overhead. I take briefs end-to-end from scoping to delivery."
            items={businessOfferings}
            accent="navy"
          />
          <AudiencePanel
            icon={User}
            badge="For Individuals"
            title="Freelance work, consulting & mentoring"
            subtitle="Hands-on help for founders, freelancers, students and career switchers — from one-off builds to structured mentoring sessions."
            items={individualOfferings}
            accent="cyan"
          />
        </div>

        {/* Direct channels — 4 method cards */}
        <div className="reveal">
          <div className="flex items-baseline justify-between mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B7A94]">Direct channels</p>
            <div className="flex items-center gap-1.5 text-[11.5px] text-[#6B7A94]">
              <Clock size={12} className="text-[#0F8FB3]" />
              <span>Typical reply within <span className="font-semibold text-[#0E1F38]">48 hours</span></span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {contactMethods.map((m) => (
              <MethodCard key={m.label} method={m} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

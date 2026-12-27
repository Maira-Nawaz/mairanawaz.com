import { useState } from 'react';
import { ExternalLink, X, BarChart3, Database, BrainCircuit, ArrowUpRight, Check, Mail, Lock, Beaker, Hammer } from 'lucide-react';
import { GithubIcon } from './icons/SocialIcons';
import { projects } from '../data/portfolio';

const FILTERS = ['All', 'Data Analytics', 'Data Engineering', 'AI & Automation'];

const categoryMeta = {
  'Data Analytics':   { Icon: BarChart3,    accent: '#18A9CF', short: 'Analytics' },
  'Data Engineering': { Icon: Database,     accent: '#123B70', short: 'Engineering' },
  'AI & Automation':  { Icon: BrainCircuit, accent: '#0F8FB3', short: 'AI' },
};

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

/* ──────────────────────────────────────────────────────────────────── */
/*  Status badge                                                        */
/* ──────────────────────────────────────────────────────────────────── */
function StatusBadge({ status }) {
  if (!status || status === 'production') return null;
  const map = {
    experiment: { Icon: Beaker, label: 'Experiment', cls: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]' },
    wip:        { Icon: Hammer, label: 'In progress', cls: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]' },
  };
  const m = map[status];
  if (!m) return null;
  const { Icon, label, cls } = m;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold border ${cls}`}>
      <Icon size={10} strokeWidth={2.4} />
      {label}
    </span>
  );
}

/* ──────────────────────────────────────────────────────────────────── */
/*  Category-specific fallback visuals (used when image absent)         */
/* ──────────────────────────────────────────────────────────────────── */
function AnalyticsPreview({ color = '#18A9CF' }) {
  return (
    <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`fa-${color}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="20" y1={30 + i * 32} x2="380" y2={30 + i * 32} stroke="#DCE6F2" strokeDasharray="3 4" />
      ))}
      {[60, 92, 48, 110, 78, 130, 95].map((h, i) => (
        <rect key={i} x={40 + i * 48} y={160 - h} width="18" height={h} rx="2" fill={i === 5 ? color : '#C9E8F1'} />
      ))}
      <path d="M 50 120 L 100 95 L 148 110 L 196 72 L 244 85 L 292 50 L 340 68" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 50 120 L 100 95 L 148 110 L 196 72 L 244 85 L 292 50 L 340 68 L 340 160 L 50 160 Z" fill={`url(#fa-${color})`} />
      {[[50, 120], [100, 95], [148, 110], [196, 72], [244, 85], [292, 50], [340, 68]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="white" stroke={color} strokeWidth="1.8" />
      ))}
    </svg>
  );
}

function EngineeringPreview({ color = '#123B70' }) {
  return (
    <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <g>
        <rect x="24" y="68" width="68" height="44" rx="8" fill="white" stroke="#D5EAF2" />
        <rect x="36" y="80" width="18" height="20" rx="2" fill="#EAF8FC" />
        <circle cx="72" cy="82" r="2" fill={color} />
        <circle cx="72" cy="90" r="2" fill="#18A9CF" />
        <circle cx="72" cy="98" r="2" fill="#7CD1E8" />
        <text x="58" y="130" textAnchor="middle" fontSize="8" fill="#6B7A94" fontWeight="600">SOURCE</text>
        <path d="M 96 90 L 136 90" stroke="#18A9CF" strokeWidth="1.5" strokeDasharray="4 3" />
        <polygon points="136,86 140,90 136,94" fill="#18A9CF" />
        <rect x="144" y="68" width="68" height="44" rx="8" fill={color} />
        <g transform="translate(178, 90)">
          <circle r="9" fill="none" stroke="#7CD1E8" strokeWidth="1.5" />
          <circle r="3" fill="#7CD1E8" />
        </g>
        <text x="178" y="130" textAnchor="middle" fontSize="8" fill="#6B7A94" fontWeight="600">TRANSFORM</text>
        <path d="M 216 90 L 256 90" stroke="#18A9CF" strokeWidth="1.5" strokeDasharray="4 3" />
        <polygon points="256,86 260,90 256,94" fill="#18A9CF" />
        <rect x="264" y="68" width="68" height="44" rx="8" fill="white" stroke="#D5EAF2" />
        <ellipse cx="298" cy="78" rx="18" ry="5" fill="none" stroke={color} strokeWidth="1.5" />
        <path d="M 280 78 L 280 98" stroke={color} strokeWidth="1.5" />
        <path d="M 316 78 L 316 98" stroke={color} strokeWidth="1.5" />
        <ellipse cx="298" cy="98" rx="18" ry="5" fill="none" stroke={color} strokeWidth="1.5" />
        <text x="298" y="130" textAnchor="middle" fontSize="8" fill="#6B7A94" fontWeight="600">WAREHOUSE</text>
      </g>
    </svg>
  );
}

function AIPreview({ color = '#0F8FB3' }) {
  return (
    <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`ag-${color}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="90" r="80" fill={`url(#ag-${color})`} />
      <circle cx="200" cy="90" r="26" fill={color} />
      <text x="200" y="138" textAnchor="middle" fontSize="8" fill={color} fontWeight="700" letterSpacing="2">AGENT</text>
      {[{ x: 70, y: 40, label: 'EMAIL' }, { x: 332, y: 40, label: 'LLM' }, { x: 54, y: 130, label: 'RAG' }, { x: 346, y: 130, label: 'TOOLS' }].map((n, i) => (
        <g key={i}>
          <line x1="200" y1="90" x2={n.x} y2={n.y} stroke="#C9E8F1" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={n.x} cy={n.y} r="14" fill="white" stroke="#D5EAF2" strokeWidth="1" />
          <circle cx={n.x} cy={n.y} r="4" fill="#18A9CF" />
          <text x={n.x} y={n.y + 26} textAnchor="middle" fontSize="7" fill="#6B7A94" fontWeight="700" letterSpacing="1.5">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

function CategoryFallback({ category }) {
  if (category === 'Data Engineering') return <EngineeringPreview />;
  if (category === 'AI & Automation')  return <AIPreview />;
  return <AnalyticsPreview />;
}

/* ──────────────────────────────────────────────────────────────────── */
/*  Preview — real screenshot if available, fallback to SVG             */
/* ──────────────────────────────────────────────────────────────────── */
function ProjectPreview({ project, fit = 'cover' }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    return <CategoryFallback category={project.category} />;
  }

  return (
    <>
      {!loaded && (
        <div className="absolute inset-0">
          <CategoryFallback category={project.category} />
        </div>
      )}
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${fit === 'contain' ? 'object-contain bg-white' : 'object-cover'}`}
      />
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────── */
/*  Modal                                                               */
/* ──────────────────────────────────────────────────────────────────── */
function ProjectModal({ project, onClose }) {
  const { short } = categoryMeta[project.category] || categoryMeta['Data Analytics'];
  const isClient = project.confidential;
  return (
    <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4 py-8 md:py-12 bg-[#0B1F3E]/60 backdrop-blur-sm overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full border border-[#E5EDF7] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="relative h-64 bg-[#F5F8FB] border-b border-[#E5EDF7] overflow-hidden">
          <ProjectPreview project={project} fit="contain" />
          <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 bg-white hover:bg-[#F5F8FB] rounded-lg border border-[#E5EDF7] flex items-center justify-center transition-colors z-10" aria-label="Close">
            <X size={16} className="text-[#334663]" />
          </button>
          <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
            <span className="chip-cyan px-3 py-1 rounded-full text-[11px] font-semibold">{short}</span>
            {project.featured && <span className="chip-navy px-3 py-1 rounded-full text-[11px] font-semibold">Featured</span>}
            {isClient && (
              <span className="inline-flex items-center gap-1 bg-white border border-[#C9E8F1] text-[#0F8FB3] rounded-full px-3 py-1 text-[11px] font-semibold">
                <Lock size={10} strokeWidth={2.4} /> Client project
              </span>
            )}
            <StatusBadge status={project.status} />
          </div>
        </div>

        <div className="p-7 md:p-9 space-y-6">
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#0E1F38] tracking-tight mb-2 leading-tight">{project.title}</h3>
            <p className="text-[15.5px] text-[#334663] leading-[1.7]">{project.shortDesc}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 pt-2">
            <div>
              <h4 className="text-[10.5px] font-semibold text-[#6B7A94] uppercase tracking-[0.18em] mb-2">The Problem</h4>
              <p className="text-[14.5px] text-[#334663] leading-[1.7]">{project.problem}</p>
            </div>
            <div>
              <h4 className="text-[10.5px] font-semibold text-[#6B7A94] uppercase tracking-[0.18em] mb-2">My Approach</h4>
              <p className="text-[14.5px] text-[#334663] leading-[1.7]">{project.solution}</p>
            </div>
          </div>
          <div>
            <h4 className="text-[10.5px] font-semibold text-[#6B7A94] uppercase tracking-[0.18em] mb-3">Key Outcomes</h4>
            <ul className="space-y-2.5">
              {project.outcomes.map((o, i) => (
                <li key={i} className="flex items-start gap-3 text-[14.5px] text-[#334663]">
                  <span className="mt-1 shrink-0 w-5 h-5 rounded-full bg-[#EAF8FC] border border-[#C9E8F1] flex items-center justify-center">
                    <Check size={11} className="text-[#0F8FB3]" strokeWidth={3} />
                  </span>
                  <span className="leading-[1.65]">{o}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10.5px] font-semibold text-[#6B7A94] uppercase tracking-[0.18em] mb-3">Technologies</h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (<span key={t} className="chip">{t}</span>))}
            </div>
          </div>
          <div className="flex gap-3 pt-3 border-t border-[#E5EDF7]">
            {isClient ? (
              <>
                <span className="btn btn-ghost text-sm px-5 py-2.5 opacity-70 cursor-default" title="Code not public — client work">
                  <Lock size={14} strokeWidth={2.2} /> Client work · code private
                </span>
                <button
                  onClick={() => { onClose(); scrollToContact(); }}
                  className="btn btn-primary text-sm px-5 py-2.5"
                >
                  <Mail size={14} strokeWidth={2.2} /> Request a case study
                </button>
              </>
            ) : (
              <>
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-sm px-5 py-2.5"><GithubIcon size={15} /> View Code</a>
                ) : (
                  <span className="btn btn-ghost text-sm px-5 py-2.5 opacity-60 cursor-not-allowed"><GithubIcon size={15} /> Code Private</span>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary text-sm px-5 py-2.5"><ExternalLink size={15} /> Live Demo</a>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────── */
/*  Project card (compact — used in the main grid)                     */
/* ──────────────────────────────────────────────────────────────────── */
function ProjectCard({ project, onView }) {
  const { Icon, short } = categoryMeta[project.category] || categoryMeta['Data Analytics'];
  const isClient = project.confidential;

  return (
    <article className="group card card-hover flex flex-col h-full overflow-hidden">
      <button onClick={() => onView(project)} className="relative h-52 bg-[#F5F8FB] border-b border-[#E5EDF7] overflow-hidden cursor-pointer" aria-label={`View ${project.title}`}>
        <ProjectPreview project={project} />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          <span className="bg-white/95 backdrop-blur-sm border border-[#E5EDF7] rounded-full px-2.5 py-1 flex items-center gap-1.5 text-[10.5px] font-semibold text-[#102C55] shadow-sm">
            <Icon size={10} className="text-[#0F8FB3]" strokeWidth={2.4} /> {short}
          </span>
          {project.featured && <span className="bg-[#102C55] text-white rounded-full px-2.5 py-1 text-[10.5px] font-semibold shadow-sm">Featured</span>}
          {isClient && (
            <span className="bg-[#EAF8FC]/95 backdrop-blur-sm border border-[#C9E8F1] text-[#0F8FB3] rounded-full px-2.5 py-1 flex items-center gap-1 text-[10.5px] font-semibold shadow-sm">
              <Lock size={9} strokeWidth={2.4} /> Client project
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <StatusBadge status={project.status} />
        </div>
      </button>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-[20px] font-semibold text-[#0E1F38] leading-snug tracking-tight mb-2">{project.title}</h3>
        <p className="text-[14.5px] text-[#6B7A94] leading-[1.65] flex-1 mb-5">{project.shortDesc}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 4).map((t) => (<span key={t} className="text-[11px] text-[#334663] bg-[#F5F8FB] border border-[#E5EDF7] px-2 py-0.5 rounded">{t}</span>))}
          {project.tech.length > 4 && <span className="text-[11px] text-[#94A3B8] bg-[#F5F8FB] border border-[#E5EDF7] px-2 py-0.5 rounded">+{project.tech.length - 4}</span>}
        </div>
        <div className="flex items-center justify-between pt-5 border-t border-[#E5EDF7]">
          {isClient ? (
            <button onClick={scrollToContact} className="link-underline">Request case study<ArrowUpRight size={14} strokeWidth={2.4} /></button>
          ) : (
            <button onClick={() => onView(project)} className="link-underline">View project<ArrowUpRight size={14} strokeWidth={2.4} /></button>
          )}
          <div className="flex gap-1.5">
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-8 h-8 flex items-center justify-center border border-[#E5EDF7] rounded-md text-[#6B7A94] hover:text-[#18A9CF] hover:border-[#C9E8F1] transition-colors"><GithubIcon size={14} /></a>}
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live" className="w-8 h-8 flex items-center justify-center border border-[#E5EDF7] rounded-md text-[#6B7A94] hover:text-[#18A9CF] hover:border-[#C9E8F1] transition-colors"><ExternalLink size={14} /></a>}
            {isClient && (
              <span className="w-8 h-8 flex items-center justify-center border border-[#E5EDF7] rounded-md text-[#CBDDF0]" title="Client work — code not public">
                <Lock size={13} strokeWidth={2.2} />
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ──────────────────────────────────────────────────────────────────── */
/*  Spotlight card (larger — shown in the hero strip above the grid)   */
/* ──────────────────────────────────────────────────────────────────── */
function SpotlightCard({ project, onView }) {
  const { Icon, short } = categoryMeta[project.category] || categoryMeta['Data Analytics'];
  return (
    <article className="group card card-hover flex flex-col h-full overflow-hidden">
      <button
        onClick={() => onView(project)}
        className="relative h-56 lg:h-64 bg-[#F5F8FB] border-b border-[#E5EDF7] overflow-hidden cursor-pointer"
        aria-label={`View ${project.title}`}
      >
        <ProjectPreview project={project} />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          <span className="bg-white/95 backdrop-blur-sm border border-[#E5EDF7] rounded-full px-2.5 py-1 flex items-center gap-1.5 text-[10.5px] font-semibold text-[#102C55] shadow-sm">
            <Icon size={10} className="text-[#0F8FB3]" strokeWidth={2.4} /> {short}
          </span>
          <span className="bg-[#102C55] text-white rounded-full px-2.5 py-1 text-[10.5px] font-semibold shadow-sm">
            Spotlight
          </span>
        </div>
      </button>
      <div className="p-6 lg:p-7 flex flex-col flex-1">
        <h3 className="font-display text-[22px] lg:text-[23px] font-semibold text-[#0E1F38] leading-snug tracking-tight mb-2.5">
          {project.title}
        </h3>
        <p className="text-[14.5px] text-[#6B7A94] leading-[1.65] flex-1 mb-5">{project.shortDesc}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="text-[11px] text-[#334663] bg-[#F5F8FB] border border-[#E5EDF7] px-2 py-0.5 rounded">
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="text-[11px] text-[#94A3B8] bg-[#F5F8FB] border border-[#E5EDF7] px-2 py-0.5 rounded">
              +{project.tech.length - 5}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between pt-5 border-t border-[#E5EDF7]">
          <button onClick={() => onView(project)} className="link-underline">
            View case study<ArrowUpRight size={14} strokeWidth={2.4} />
          </button>
          <div className="flex gap-1.5">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-8 h-8 flex items-center justify-center border border-[#E5EDF7] rounded-md text-[#6B7A94] hover:text-[#18A9CF] hover:border-[#C9E8F1] transition-colors">
                <GithubIcon size={14} />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="w-8 h-8 flex items-center justify-center border border-[#E5EDF7] rounded-md text-[#6B7A94] hover:text-[#18A9CF] hover:border-[#C9E8F1] transition-colors">
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ──────────────────────────────────────────────────────────────────── */
/*  Section                                                             */
/* ──────────────────────────────────────────────────────────────────── */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const hasProjects = projects.length > 0;
  const spotlight = projects.filter((p) => p.showcase);
  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-16 lg:py-24 bg-[#F5F8FB]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="reveal grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-end mb-10 lg:mb-14">
          <div>
            <span className="eyebrow mb-5 block">Selected work</span>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-[#0E1F38] tracking-tight leading-[1.08] text-balance">
              Projects that solved<br /><span className="serif-italic text-[#18A9CF]">real</span> problems.
            </h2>
          </div>
          <div className="lg:pb-2 max-w-lg">
            <p className="text-[16px] text-[#334663] leading-relaxed text-pretty">
              A curated selection across analytics, data engineering, and AI — each shaped around a concrete business question rather than a tech demo.
            </p>
          </div>
        </div>

        {hasProjects ? (
          <>
            {/* Spotlight strip */}
            {spotlight.length > 0 && (
              <div className="mb-14 lg:mb-20">
                <div className="flex items-baseline justify-between mb-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B7A94]">Spotlight</p>
                  <span className="text-[11px] font-mono text-[#6B7A94]">{spotlight.length} featured</span>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                  {spotlight.map((project) => (
                    <SpotlightCard key={project.id} project={project} onView={setSelectedProject} />
                  ))}
                </div>
              </div>
            )}

            {/* All projects */}
            <div>
              <div className="flex items-baseline justify-between mb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B7A94]">All projects</p>
                <span className="text-[11px] font-mono text-[#6B7A94]">{projects.length} total</span>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2 mb-10">
                <span className="text-[11px] font-semibold text-[#6B7A94] uppercase tracking-[0.18em] mr-3 hidden sm:block">Filter</span>
                {FILTERS.map((f) => (
                  <button key={f} onClick={() => setActiveFilter(f)} className={`filter-pill ${activeFilter === f ? 'active' : ''}`}>{f}</button>
                ))}
              </div>

              {/* Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                {filtered.map((project) => (
                  <ProjectCard key={project.id} project={project} onView={setSelectedProject} />
                ))}
              </div>
            </div>
          </>
        ) : null}
      </div>

      {selectedProject && (<ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />)}
    </section>
  );
}

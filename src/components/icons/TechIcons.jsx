/*
 * Minimal, hand-crafted glyphs for the Skills section.
 * Monochrome — inherit currentColor so they recolour on hover/dark backgrounds.
 * Sized at 14px by default to match the chip typography.
 */

const Svg = ({ children, size = 14, viewBox = '0 0 24 24', className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox={viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

/* ─── Analytics & BI ─────────────────────────────────────────────── */
export const PowerBIIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="14" width="4" height="7" rx="1" />
    <rect x="10" y="9" width="4" height="12" rx="1" />
    <rect x="17" y="4" width="4" height="17" rx="1" />
  </Svg>
);

export const DAXIcon = (p) => (
  <Svg {...p}>
    <path d="M4 5h5a5 5 0 0 1 5 5v4a5 5 0 0 1-5 5H4z" />
    <path d="M17 9v10M21 9v10M17 9l4 10" />
  </Svg>
);

export const PowerQueryIcon = (p) => (
  <Svg {...p}>
    <circle cx="10" cy="10" r="6" />
    <path d="m15 15 5 5" />
    <path d="M7 10h6M10 7v6" />
  </Svg>
);

export const LookerIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="7" />
    <path d="M5 12h14M12 5v14" />
  </Svg>
);

export const MetabaseIcon = (p) => (
  <Svg {...p}>
    <circle cx="6" cy="6" r="2" />
    <circle cx="18" cy="6" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="6" cy="18" r="2" />
    <circle cx="18" cy="18" r="2" />
  </Svg>
);

export const ExcelIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M8 8l8 8M16 8l-8 8" />
  </Svg>
);

export const ChartIcon = (p) => (
  <Svg {...p}>
    <path d="M3 3v18h18" />
    <path d="M7 15l4-4 3 3 5-6" />
  </Svg>
);

export const TargetIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </Svg>
);

/* ─── Engineering ────────────────────────────────────────────────── */
export const SQLIcon = (p) => (
  <Svg {...p}>
    <ellipse cx="12" cy="5" rx="8" ry="2.5" />
    <path d="M4 5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V5" />
    <path d="M4 11v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6" />
  </Svg>
);

export const PythonIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3c-3 0-5 1-5 3v3h5" />
    <path d="M12 3c3 0 5 1 5 3v6c0 2-2 3-5 3H9c-3 0-5 1-5 3v3c0 2 2 3 5 3h3" />
    <path d="M12 21c3 0 5-1 5-3v-3h-5" />
    <circle cx="9.5" cy="6" r="0.6" fill="currentColor" />
    <circle cx="14.5" cy="18" r="0.6" fill="currentColor" />
  </Svg>
);

export const BigQueryIcon = (p) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="M8 11a3 3 0 1 0 6 0 3 3 0 1 0-6 0" />
    <path d="m16 16 4 4" />
  </Svg>
);

export const SnowflakeIcon = (p) => (
  <Svg {...p}>
    <path d="M12 2v20M4 7l16 10M4 17l16-10M2 12h20" />
    <path d="M12 6l-2 2M12 6l2 2M12 18l-2-2M12 18l2-2" />
  </Svg>
);

export const GCPIcon = (p) => (
  <Svg {...p}>
    <path d="M18 10a6 6 0 0 0-11-2 5 5 0 0 0-2 9.6" />
    <path d="M12 12v9M8 17l4 4 4-4" />
  </Svg>
);

export const FlowIcon = (p) => (
  <Svg {...p}>
    <rect x="2" y="9" width="6" height="6" rx="1" />
    <rect x="16" y="9" width="6" height="6" rx="1" />
    <circle cx="12" cy="12" r="3" />
    <path d="M8 12h1M15 12h1" />
  </Svg>
);

export const SchemaIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="8" y="14" width="8" height="7" rx="1" />
    <path d="M6.5 10v2a2 2 0 0 0 2 2M17.5 10v2a2 2 0 0 1-2 2" />
  </Svg>
);

export const AirflowIcon = (p) => (
  <Svg {...p}>
    <path d="M3 12h4l2-6 4 12 2-6h6" />
  </Svg>
);

/* ─── AI & GenAI ─────────────────────────────────────────────────── */
export const LLMIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="4" width="18" height="14" rx="3" />
    <circle cx="9" cy="11" r="1.2" fill="currentColor" />
    <circle cx="15" cy="11" r="1.2" fill="currentColor" />
    <path d="M9 18l-2 3M15 18l2 3" />
  </Svg>
);

export const RAGIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3c-5 0-8 3-8 6 0 2 1 3 3 4l-1 4 4-3h2c5 0 8-3 8-6s-3-5-8-5z" />
    <circle cx="9" cy="9" r="0.8" fill="currentColor" />
    <circle cx="12" cy="9" r="0.8" fill="currentColor" />
    <circle cx="15" cy="9" r="0.8" fill="currentColor" />
  </Svg>
);

export const AgentIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3v2M12 19v2M4 12H2M22 12h-2M6 6l-1.5-1.5M18 6l1.5-1.5M6 18l-1.5 1.5M18 18l1.5 1.5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </Svg>
);

export const N8NIcon = (p) => (
  <Svg {...p}>
    <circle cx="5" cy="6" r="2" />
    <circle cx="5" cy="18" r="2" />
    <circle cx="19" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <path d="M7 6l3.5 5.5M7 18l3.5-5.5M14 12h3" />
  </Svg>
);

export const VectorIcon = (p) => (
  <Svg {...p}>
    <path d="M12 2l10 5v10l-10 5-10-5V7z" />
    <path d="M2 7l10 5 10-5M12 12v10" />
  </Svg>
);

export const EmbeddingIcon = (p) => (
  <Svg {...p}>
    <circle cx="6" cy="7" r="1.6" />
    <circle cx="11" cy="4.5" r="1.6" />
    <circle cx="17" cy="8" r="1.6" />
    <circle cx="8" cy="14" r="1.6" />
    <circle cx="14" cy="17" r="1.6" />
    <circle cx="19" cy="14" r="1.6" />
    <path d="M6 7l5-2.5M11 4.5L17 8M8 14l-2-7M8 14l3 3M14 17l5-3M17 8l2 6" strokeWidth="0.9" opacity="0.6" />
  </Svg>
);

export const OpenAIIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 7l4 2.5v5L12 17l-4-2.5v-5zM12 7v5M12 12l4.5-2.5M12 12l-4.5-2.5M12 17v-5" strokeWidth="1" />
  </Svg>
);

export const GoogleIcon = (p) => (
  <Svg {...p}>
    <path d="M22 12a10 10 0 1 1-5-8.7" />
    <path d="M22 12h-10" />
  </Svg>
);


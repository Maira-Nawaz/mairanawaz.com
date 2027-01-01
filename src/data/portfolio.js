// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO DATA — Edit this file to update all website content
// ─────────────────────────────────────────────────────────────────────────────

export const personal = {
  name: 'Maira Nawaz',
  title: 'Data & AI Professional',
  tagline: 'From Data to What\'s Next.',
  taglineSub: 'Building reliable data systems, actionable insights, and practical AI solutions.',
  heroBio:
    "A Data & AI Professional with 2+ years of hands-on industry experience — building reliable data systems, turning complex data into clear decisions, and shipping practical AI-powered solutions that solve real business problems.",
  email: 'mairanawaz.ch@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mairanawaz/',
  github: 'https://github.com/Maira-Nawaz',
  topmate: 'https://topmate.io/maira_nawaz',
  upwork: 'https://www.upwork.com/freelancers/~016f4cabf041cd6677',
  resumeUrl: '/resume-maira-nawaz.pdf',             // ← Place your PDF in /public and update this path
  location: 'Rawalpindi, Pakistan',
};

// Verified Upwork stats — update only with publicly visible data from the profile.
export const upworkStats = {
  completedJobs: 3,
  rating: '5.0',
};

export const aboutMe = {
  paragraphs: [
    "I'm a Data & AI Professional with 2+ years of hands-on industry experience, helping organisations turn fragmented data into decisions they can actually act on — through reliable pipelines, well-modelled warehouses, polished BI dashboards and practical AI applications.",
    "My work spans Data Analytics, Data Engineering and Business Intelligence — designing ETL/ELT pipelines, data models and KPI frameworks on tools like BigQuery, Snowflake, Power BI and Python. I pick the right instrument for each problem rather than defaulting to the trendy one.",
    "Over the past year I've extended that foundation into AI Engineering — shipping practical applications with Generative AI, Retrieval-Augmented Generation, AI Agents and LLM integrations. For me, AI isn't a trend to chase; it's a capability that, paired with solid data foundations, creates genuinely useful products.",
    "Alongside client work I mentor aspiring data professionals, helping 100+ beginners build real skills, avoid common mistakes, and move through their first data role with confidence.",
  ],
  // Concrete, business-outcome offer (shown as inline bullets in the About section)
  businessOutcomes: [
    'Transform fragmented data into actionable insights',
    'Build reliable, production-grade data pipelines',
    'Design BI dashboards and reporting systems',
    'Ship practical AI applications and intelligent automation',
  ],
  // Only verified metrics — sourced from Upwork profile, Topmate profile, resume.
  stats: [
    { value: '2+',   label: 'Years professional experience' },
    { value: '100+', label: 'Mentees guided' },
    { value: '4.8★', label: 'Mentoring rating · 24 ratings' },
    { value: '23',   label: 'Written testimonials' },
  ],
};

// tier: 'core' = daily tool, deep hands-on experience
//       'practical' = used on real projects, confident
//       'exploring' = currently learning / newer to stack
export const skills = [
  {
    id: 'analytics',
    category: 'Data Analytics & BI',
    icon: 'BarChart3',
    hint: 'Decision-ready dashboards and KPI frameworks',
    items: [
      { name: 'Power BI',           iconKey: 'powerbi',    tier: 'core' },
      { name: 'DAX',                iconKey: 'dax',        tier: 'core' },
      { name: 'Power Query',        iconKey: 'powerquery', tier: 'practical' },
      { name: 'Looker Studio',      iconKey: 'looker',     tier: 'practical' },
      { name: 'Metabase',           iconKey: 'metabase',   tier: 'practical' },
      { name: 'Excel',              iconKey: 'excel',      tier: 'core' },
      { name: 'Data Visualisation', iconKey: 'chart',      tier: 'core' },
      { name: 'KPI Development',    iconKey: 'target',     tier: 'practical' },
    ],
  },
  {
    id: 'engineering',
    category: 'Data Engineering',
    icon: 'Database',
    hint: 'Pipelines, warehouses and reliable data flow',
    items: [
      { name: 'SQL',                iconKey: 'sql',       tier: 'core' },
      { name: 'Python',             iconKey: 'python',    tier: 'core' },
      { name: 'BigQuery',           iconKey: 'bigquery',  tier: 'core' },
      { name: 'Snowflake',          iconKey: 'snowflake', tier: 'practical' },
      { name: 'Microsoft Fabric',   iconKey: 'flow',      tier: 'practical' },
      { name: 'PySpark',            iconKey: 'python',    tier: 'practical' },
      { name: 'GCP',                iconKey: 'gcp',       tier: 'practical' },
      { name: 'ETL / ELT',          iconKey: 'flow',      tier: 'core' },
      { name: 'Data Modeling',      iconKey: 'schema',    tier: 'practical' },
      { name: 'Airflow',            iconKey: 'airflow',   tier: 'exploring' },
    ],
  },
  {
    id: 'genai',
    category: 'Generative AI & RAG',
    icon: 'Sparkles',
    hint: 'LLM integrations and retrieval-augmented apps',
    items: [
      { name: 'Python',                 iconKey: 'python',    tier: 'core' },
      { name: 'LLM Integrations',       iconKey: 'llm',       tier: 'practical' },
      { name: 'Retrieval-Augmented Gen',iconKey: 'rag',       tier: 'practical' },
      { name: 'Embeddings',             iconKey: 'embedding', tier: 'practical' },
      { name: 'Vector Databases',       iconKey: 'vector',    tier: 'practical' },
      { name: 'Prompt Engineering',     iconKey: 'target',    tier: 'practical' },
      { name: 'OpenAI API',             iconKey: 'openai',    tier: 'exploring' },
    ],
  },
  {
    id: 'agents',
    category: 'AI Agents & Automation',
    icon: 'Bot',
    hint: 'Agentic workflows and intelligent automation',
    items: [
      { name: 'n8n Automation',         iconKey: 'n8n',    tier: 'practical' },
      { name: 'AI Agents',              iconKey: 'agent',  tier: 'practical' },
      { name: 'Agentic Workflows',      iconKey: 'flow',   tier: 'practical' },
      { name: 'Tool Integrations',      iconKey: 'schema', tier: 'practical' },
      { name: 'Multi-step Pipelines',   iconKey: 'airflow',tier: 'exploring' },
      { name: 'Google ADK',             iconKey: 'google', tier: 'exploring' },
    ],
  },
];

// Projects — all content sourced from public GitHub READMEs on github.com/Maira-Nawaz
export const projects = [
  // ── AI & Automation ────────────────────────────────────────────────────────
  {
    id: 0,
    title: 'AI-Powered LinkedIn Content Automation',
    category: 'AI & Automation',
    shortDesc:
      'Human-in-the-loop n8n workflow that discovers industry news, evaluates relevance with an LLM, drafts a LinkedIn post, waits for email approval, then publishes via the LinkedIn API.',
    problem:
      'Consistent LinkedIn content takes real time — finding relevant industry news, filtering what\'s worth sharing, writing a draft, reviewing it, and publishing. Done manually, most of this is repetitive work that gets skipped on busy days, so posting cadence suffers.',
    solution:
      'Built an end-to-end n8n workflow that runs on a daily trigger: pulls articles from the GNews API across chosen topics, normalises them, keeps only the last 24 hours, and passes each one through an LLM relevance check. Relevant articles go to a second LLM chain that drafts the post. The draft is emailed to the owner for approval via Gmail — only approved drafts are published through the LinkedIn API. The principle is simple: AI prepares, human reviews, automation publishes.',
    tech: ['n8n', 'LLM Chains', 'Groq', 'GNews API', 'Gmail API', 'LinkedIn API', 'Human-in-the-Loop'],
    outcomes: [
      'Fully automated news → draft → approval → publish pipeline',
      'Human-in-the-loop safeguard — nothing publishes without explicit email approval',
      'Topic-filtered article retrieval (AI, GenAI, Agents, Data Engineering, Analytics, Automation, MarTech)',
      'Structured LLM relevance scoring prevents low-quality drafts from being generated',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/AI-Powered-LinkedIn-Content-Automation',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/AI-Powered-LinkedIn-Content-Automation/main/assets/Workflow.jpeg',
    featured: true,
  },
  {
    id: 1,
    title: 'deal-pilot — Multi-Agent Sales Intelligence',
    category: 'AI & Automation',
    shortDesc:
      'End-to-end B2B sales automation orchestrated through n8n with four specialised AI agents — from prospect research to pipeline health monitoring.',
    problem:
      'B2B sales teams waste 60–70% of their time on non-selling activities — researching prospects, writing emails, updating CRMs, and manually tracking which deals need attention. Generic outreach lands at 2–4% reply rates while deals quietly stall in the pipeline.',
    solution:
      'Built three orchestrated n8n workflows that run four AI agents end-to-end. A Research Agent profiles each new prospect, a Strategy Agent plans the outreach angle, a Content Writer Agent drafts 3 personalised emails, and a Deal Health Monitor scores active deals every 6 hours. The full sequence posts to Slack for human approval before Gmail sends on the SDR\'s behalf. All agents run locally via Ollama, with Supabase PostgreSQL + pgvector handling state and knowledge.',
    tech: ['n8n', 'Ollama', 'Llama 3.1', 'Supabase', 'pgvector', 'Gmail API', 'Slack API', 'Google Sheets'],
    outcomes: [
      '3 orchestrated workflows and 8-table Supabase schema covering prospects, intelligence, sequences, messages and deals',
      '4 specialised AI agents (Research · Strategy · Content Writer · Deal Health)',
      'Human-in-the-loop Slack approval before any outreach is sent',
      '$0/month infrastructure cost — all models run locally via Ollama',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/deal-pilot',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/deal-pilot/main/assets/workflow.png',
    featured: true,
    showcase: true,
  },
  {
    id: 2,
    title: 'PolicyLens — Production-Grade RAG Assistant',
    category: 'AI & Automation',
    shortDesc:
      'Internal RAG assistant that answers company policy questions — grounded in real documents, version-aware, jurisdiction-aware, and honest about what it doesn\'t know.',
    problem:
      'Policy documents change over time, differ by jurisdiction, and sometimes don\'t exist for a given combination of situation and market. A naive "chat with your documents" tool answers using whatever document is most textually similar — even if it\'s outdated, from the wrong country, or shouldn\'t be answered at all. That\'s a real compliance risk.',
    solution:
      'Built a full-stack RAG system with a hand-curated corpus of 23 policies across 5 areas × 3 jurisdictions, including deliberate version-conflict pairs and known gaps. The pipeline embeds with Gemini, retrieves from Supabase/pgvector with metadata filters, reranks with a local cross-encoder, and generates grounded answers with citations. A forced-refusal safeguard rejects any answer that doesn\'t actually cite a retrieved document.',
    tech: ['FastAPI', 'Next.js', 'Supabase', 'pgvector', 'Gemini', 'Cross-Encoder Reranker', 'TypeScript', 'Tailwind'],
    outcomes: [
      '23-document synthetic corpus with 5 version-conflict pairs and 3 deliberate gaps for evaluation',
      '35 hand-authored gold Q&A pairs across answer / clarify / refuse categories',
      'Full observability — every query logs retrieved docs, groundedness score, latency and token usage',
      'Provider-agnostic model interface — swap Gemini for another LLM via config, no rewrite',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Policy-Lense-RAG-Chatbot',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/Policy-Lense-RAG-Chatbot/main/assets/home-page.png',
    featured: true,
    showcase: true,
  },
  {
    id: 3,
    title: 'AI-Powered Customer Support Agent',
    category: 'AI & Automation',
    shortDesc:
      'n8n workflow that reads Gmail support emails, classifies them, retrieves answers from a vector knowledge base, and drafts contextual replies.',
    problem:
      'A support team was spending significant time manually triaging Gmail — reading incoming messages, searching internal docs for the right answer, and writing responses for repetitive customer queries. The workload grew with email volume and responses were inconsistent across similar requests.',
    solution:
      'Built an n8n workflow that ingests company documentation from Google Drive, generates embeddings, and stores them in a vector database. For each incoming email, a text classifier identifies real support queries, an AI agent retrieves relevant context via semantic search, and generates a contextual reply. Labels and sends are handled through the Gmail API.',
    tech: ['n8n', 'Gmail API', 'Google Drive', 'Ollama', 'Embeddings', 'Vector Search', 'RAG'],
    outcomes: [
      'End-to-end automation from knowledge-base ingestion to reply drafting',
      'Semantic search over company documentation (not keyword matching)',
      'Clean separation of concerns: classifier → retrieval → generation → send',
      'Scalable pattern that generalises to any email-driven support use case',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/gmail-ai-customer-support-agent',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/gmail-ai-customer-support-agent/main/workflow-overview.png',
    featured: true,
  },
  {
    id: 4,
    title: 'Offline Local AI Assistant',
    category: 'AI & Automation',
    shortDesc:
      'Privacy-first local LLM experiment using Ollama — benchmarking small language models on constrained hardware for performance, quality, reliability and quantisation trade-offs.',
    problem:
      'Cloud LLM APIs introduce cost, network dependency, privacy concerns and variable latency. Small local models are a real alternative when offline capability or data privacy matters — but they come with their own trade-offs around CPU/RAM limits, slower inference and output reliability.',
    solution:
      'Benchmarked three small models (Qwen 2.5 1.5B, Llama 3.2 1B, Phi-3.5) on a constrained 2-core / 8GB RAM machine using a standardised 40-prompt evaluation set across 8 task categories. Measured time-to-first-token, latency, tokens/second and task accuracy, then tested structured-output reliability with Pydantic validation and retry logic.',
    tech: ['Ollama', 'Python', 'Qwen 2.5', 'Llama 3.2', 'Phi-3.5', 'Pydantic', 'Structured Outputs'],
    outcomes: [
      'Qwen 2.5 1.5B emerged as the strongest candidate — lowest TTFT (0.72s), lowest latency, highest throughput',
      'Qwen and Llama both scored 72.5% on the 40-prompt quality evaluation',
      'Documented quantisation trade-offs for footprint vs. quality',
      'Full reliability layer with JSON-schema validation and retry for structured outputs',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Local-AI-Assistant',
    liveUrl: '',
    featured: false,
    status: 'experiment',
  },
  {
    id: 9,
    title: 'AI Data Analysis Agent (Sheets + Gemini)',
    category: 'AI & Automation',
    shortDesc:
      'n8n workflow that turns a Google Sheet into a conversational data source — ask business questions in plain English, get answers back in seconds.',
    problem:
      'Teams collect more data than they can interrogate. The bottleneck is rarely storage — it\'s access. Simple questions ("which region slipped last month?", "average order value by channel?") still queue behind a dashboard refresh, a schema change, or an analyst\'s time.',
    solution:
      'Built an n8n workflow that exposes a chat interface powered by an AI agent. The agent reasons with Google Gemini, keeps session memory for follow-up questions, and calls a Google Sheets tool in read mode to pull rows on demand. A carefully-written system prompt describes the sheet\'s columns, grain and rules so the agent answers honestly — and declines when the data can\'t support the question.',
    tech: ['n8n', 'Google Gemini', 'Google Sheets API', 'AI Agent', 'Conversation Memory'],
    outcomes: [
      'Chat-with-your-data pattern — removes the "waiting on a report" bottleneck for a common class of question',
      'Conversation memory lets follow-up questions ("and the month before?") resolve correctly',
      'System-prompt-driven data contract so the agent respects the real meaning of columns',
      'Honest about limits — told to refuse rather than estimate when data can\'t answer',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/AI-Data-Analysis-Agent-n8n-Gemini-Google-Sheets-',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/AI-Data-Analysis-Agent-n8n-Gemini-Google-Sheets-/main/doc/workflow.png.jpeg',
    featured: false,
  },
  {
    id: 10,
    title: 'AI-Powered Ad Campaign Reporting',
    category: 'AI & Automation',
    shortDesc:
      'n8n workflow that retrieves campaign data, flags underperforming campaigns by CTR, generates an AI narrative with a local Ollama model, and emails a CSV report with the summary.',
    problem:
      'Marketing reporting is repetitive — pulling campaign data, calculating KPIs, filtering campaigns below benchmark, preparing a spreadsheet, writing a summary, and emailing stakeholders. Done manually each cycle, it burns hours that should go to campaign optimisation.',
    solution:
      'Built an n8n workflow that reads campaign data from Google Sheets, calculates CTR, filters campaigns below a configurable threshold, hands the filtered set to a local Ollama LLM for a concise narrative summary, exports the data as CSV, and emails stakeholders the summary + CSV attachment via Gmail.',
    tech: ['n8n', 'Google Sheets', 'Ollama', 'Gmail', 'CSV Export'],
    outcomes: [
      'End-to-end automation from data source to delivered report',
      'Configurable CTR threshold — a business rule, not a universal benchmark',
      'AI narrative paired with structured CSV so stakeholders can trust and verify',
      'Zero cloud-LLM cost — Ollama runs locally',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Automate-Ad-Campaign-Reporting-with-n8n',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/Automate-Ad-Campaign-Reporting-with-n8n/main/Automate%20Ad%20Campaign%20Reporting%20Workflow.jpg',
    featured: false,
    status: 'wip',
  },
  {
    id: 11,
    title: 'HR DeskMate — AI HR Assistant',
    category: 'AI & Automation',
    shortDesc:
      'Conversational HR assistant built with LangChain + Ollama. Classifies incoming questions, routes to specialist chains, and responds with the right tone — flagging sensitive issues for human escalation.',
    problem:
      'Employees wait on HR for routine questions (leave policy, benefits, onboarding). A generic chatbot handles the easy ones but misreads sensitive ones like conflict or unfair treatment — which need empathy and human escalation, not a canned reply.',
    solution:
      'Built HR DeskMate as the official assistant for a fictional SaaS company, CloudCare. A classifier chain detects the question type (leave, benefits, conflict, onboarding, compensation, off-topic) and routes it to the right specialist chain. Each specialist uses few-shot examples to lock the tone. Every answer returns a structured response with action items + an `escalate_to_human` flag so sensitive cases reach a human.',
    tech: ['LangChain', 'Ollama', 'Python', 'Pydantic', 'Few-Shot Prompting', 'LCEL'],
    outcomes: [
      'Covers all 7 core LangChain concepts (LLM connection, prompt templates, parsers, chains, few-shot, memory, routing)',
      '100% local execution — no API key, no cloud cost, no internet after setup',
      'Empathy-aware tone for conflict / unfair-treatment questions with auto-escalation',
      'Structured outputs with action items and `escalate_to_human` flag for every reply',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/HR-DeskMate',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/HR-DeskMate/main/HR_DeskMate.jpeg',
    featured: false,
  },
  {
    id: 12,
    title: 'Latent Value Engine — Automated B2B Lead Gen',
    category: 'AI & Automation',
    shortDesc:
      'Fully automated B2B sales pipeline that discovers local businesses missing a chatbot, writes a personalised pitch per lead, and drops everything into a one-click WhatsApp-ready CRM.',
    problem:
      'Many small businesses have websites with static contact forms. Prospects visit after hours, can\'t get answers, and leave without booking. That lost revenue is latent value — hidden money the business doesn\'t even know it\'s losing. Manually finding these prospects at scale is a full-time job.',
    solution:
      'Built an n8n pipeline that searches Google Maps via Serper.dev, filters leads by review count and website presence, scans each website\'s HTML to exclude businesses already using a chatbot, extracts contact details, then uses Groq (Llama 3.3-70b) to write a personalised 60-word pitch per clinic. Everything saves to a Google Sheets CRM with a pre-built one-click WhatsApp send button. Originally targeted dental clinics in Islamabad but the logic adapts to any niche or city.',
    tech: ['n8n', 'Serper.dev', 'Groq (Llama 3.3-70b)', 'Google Sheets', 'HTML Scraping', 'WhatsApp'],
    outcomes: [
      'End-to-end automation from Google Maps discovery to CRM-ready, personalised outreach',
      'Qualification filter — only leads with 50+ reviews and no existing chatbot',
      'Personalised 60-word pitch per lead proving research was done',
      'CRM output with one-click WhatsApp send button for fast outreach',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Latent-Value-Engine',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/Latent-Value-Engine/main/pipeline-diagram.jpeg',
    featured: false,
  },
  {
    id: 13,
    title: 'BistroBot — Restaurant Ordering Assistant',
    category: 'AI & Automation',
    shortDesc:
      'Full-stack conversational ordering bot — Streamlit web UI on the front, an n8n AI agent with Google Gemini on the back, Google Sheets as the live menu, stock and orders database.',
    problem:
      'Small restaurants want a 24/7 ordering channel but lack dev resources for a custom backend. Customers want to browse the menu, check availability, and place an order through a single conversational interface — not a form.',
    solution:
      'Built BistroBot as a full-stack solution: a Streamlit chat UI calls an n8n webhook, which runs a Google Gemini agent with session memory. The agent uses Google Sheets as three tools — Menu, Stock, Orders — reading availability live and appending confirmed orders back to the sheet. No custom DB, no custom backend code beyond the Streamlit frontend.',
    tech: ['n8n', 'Google Gemini', 'Google Sheets', 'Streamlit', 'Python', 'Webhooks'],
    outcomes: [
      'Real-time stock lookup — the bot reflects what the restaurant has in stock right now',
      'Orders written directly to the restaurant\'s Google Sheet, no CRM integration needed',
      'Session memory handles natural follow-ups like "same again" or "make it two"',
      'Quick-action prompts in the UI for common tasks (view menu, check item, place order)',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Restaurant-Bot-n8n-Streamlit',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/Restaurant-Bot-n8n-Streamlit/main/assets/n8n-workflow.png',
    featured: false,
  },

  // ── Data Analytics ─────────────────────────────────────────────────────────
  {
    id: 5,
    title: 'Credit Risk Analytics — Nova Bank',
    category: 'Data Analytics',
    shortDesc:
      'Credit risk platform combining Python ML, Logistic Regression and Power BI to predict borrower defaults and support fair, data-driven lending decisions.',
    problem:
      'Nova Bank — a digital bank issuing loans across the USA, UK and Canada — needed to balance portfolio growth with default risk. Approving more loans lifts revenue but approving too many high-risk borrowers pushes up losses. Leadership needed to identify risky borrowers early and understand the real drivers of default.',
    solution:
      'Built a 3-page Power BI dashboard (Portfolio Overview · Risk Profile · Risk Drivers) covering default rates by grade, geography, employment type, home ownership and debt-to-income ratio. Trained a Logistic Regression model on loan amount, interest rate, grade, DTI, income, employment and credit history — chosen for interpretability in a compliance-sensitive domain.',
    tech: ['Power BI', 'Python', 'Logistic Regression', 'DAX', 'Power Query', 'scikit-learn'],
    outcomes: [
      'Logistic Regression achieved ROC-AUC of 0.8735 and 82% accuracy on the test set',
      '78% recall on defaulters — prioritising early detection over precision',
      'Identified loan grade, DTI ratio and home-ownership status as the strongest default drivers',
      'Decision-support tooling rather than black-box scoring — transparent and auditable',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Credit-Risk-ML-Analysis',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/Credit-Risk-ML-Analysis/main/resources/Credit%20Risk%20Analysis_page-0001.jpg',
    featured: true,
    showcase: true,
  },
  {
    id: 6,
    title: 'Bank Churn Analysis Dashboard',
    category: 'Data Analytics',
    shortDesc:
      'Interactive Power BI dashboard revealing the key drivers of customer churn across demographics, tenure, credit-card categories and geography.',
    problem:
      'A retail bank with a 10,000-customer base was losing roughly a fifth of its customers each cycle but lacked visibility into which segments were most at risk and why — making targeted retention effort hard to prioritise.',
    solution:
      'Built a Power BI dashboard on the Churn Modelling dataset with DAX measures for churn rate segmentation by age group, gender, tenure, credit-card category, geography and monthly trend. Data model built in Power Query; drill-through views support retention-team workflows.',
    tech: ['Power BI', 'DAX', 'Power Query', 'Data Modeling'],
    outcomes: [
      'Identified a 20% overall churn rate, concentrated in Fair/Poor credit-card tiers and middle-aged customers',
      'Surfaced France and Germany as the two highest-churn geographies',
      'Mapped churn to the 2–4 year tenure window — a clear retention-intervention target',
      'Highlighted January and December as peak churn months for targeted campaigns',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Bank-Churn-Analysis-in-Power-BI',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/Bank-Churn-Analysis-in-Power-BI/main/Bank%20Churn%20Analysis.jpeg',
    featured: false,
  },
  {
    id: 16,
    title: 'AtliQ Mart — OTIF Supply Chain Analysis',
    category: 'Data Analytics',
    shortDesc:
      'Supply-chain analytics dashboard tracking On-Time, In-Full and OTIF delivery performance for an FMCG manufacturer across three cities.',
    problem:
      'AtliQ Mart — an FMCG manufacturer in Gujarat with operations in Surat, Ahmedabad and Vadodara — was losing key customers because essential products were frequently not delivered on time or not delivered in full. Without a daily service-level tracking system, the business couldn\'t spot delivery failures before they turned into non-renewed annual contracts.',
    solution:
      'Built a Power BI dashboard for the Supply Chain Analytics team covering OT%, IF% and OTIF% at city, product and customer level. Includes Line Fill Rate, Volume Fill Rate, customer-wise OTIF scoring, average delivery-delay trends, and visual comparison against target thresholds — all designed for daily review.',
    tech: ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Supply Chain Analytics'],
    outcomes: [
      'Established daily OTIF tracking replacing reactive issue handling',
      'Measured overall OTIF performance at 29%, surfacing the real scale of the service gap',
      'Identified average delivery delay of 1.69 days beyond the promised date',
      'Enabled city-level comparison — Ahmedabad outperforming Surat and Vadodara',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/AtliQ-OTIF-Analysis',
    liveUrl: 'https://captainviz.com/projects/6868dc8f89c4dd20f0384a26',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/AtliQ-OTIF-Analysis/main/resources/AtliQ%20Mart%20%E2%80%93%20OTIF%20Analysis_page-0001.jpg',
    featured: true,
    showcase: true,
  },
  {
    id: 17,
    title: 'AtliQ Hardware — Ad-hoc Business Insights (SQL + Power BI)',
    category: 'Data Analytics',
    shortDesc:
      'Codebasics Resume Challenge #4 — 10 real business questions solved for a global computer-hardware company using SQL for the analysis and Power BI for the presentation layer.',
    problem:
      'AtliQ Hardware — a leading computer-hardware company in India expanding globally — needed data-driven answers to specific operational questions from leadership: product performance, customer behaviour, discount impact, sales-channel contribution, and manufacturing-cost optimisation.',
    solution:
      'Wrote SQL queries to answer 10 pre-defined business requests covering APAC market reach, year-on-year product growth, segment counts, highest/lowest manufacturing costs, top discount customers in India, monthly gross sales for "Atliq Exclusive", quarterly volume analysis, sales-channel contribution for FY 2021, and top 3 products per division. Presented the results as a Power BI report for leadership consumption.',
    tech: ['SQL', 'Power BI', 'DAX', 'Data Modeling', 'Business Analytics'],
    outcomes: [
      '10 specific leadership questions answered with reproducible SQL',
      'Uncovered year-on-year product-portfolio growth and top-selling product divisions for FY 2021',
      'Identified highest-discount customers in India and sales-channel contribution breakdown',
      'SQL-first approach keeps the analysis auditable and portable across BI tools',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Customer-Goods-Ad-hoc-Insights-in-SQL',
    liveUrl: '',
    featured: false,
  },
  {
    id: 18,
    title: 'Global Superstore Sales Analysis',
    category: 'Data Analytics',
    shortDesc:
      'Interactive Power BI dashboard analysing 4 years of global superstore sales data — surfacing sales trends, product performance and regional growth patterns.',
    problem:
      'A 4-year global superstore sales dataset covering orders, customers, segments and regions needed to be turned into a decision-ready view. Leadership needed to see seasonal patterns, top-performing categories, and where revenue was actually concentrated across regions and customer types.',
    solution:
      'Designed a Power BI dashboard with calculated DAX measures for yearly, monthly and daily sales trends, regional breakdowns by area and city, category and sub-category performance, and customer-segment contribution (Consumer · Corporate · Home Office). Interactive filters let users drill down to specific data segments.',
    tech: ['Power BI', 'DAX', 'Power Query', 'Data Modeling'],
    outcomes: [
      'Clear seasonal patterns identified across the 4-year period',
      'Surfaced product categories that consistently outperform others',
      'Highlighted high-revenue regions for prioritisation',
      'Revealed dominant customer segments for targeted strategy',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Superstore-Sales-Analysis-in-Power-BI',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/Superstore-Sales-Analysis-in-Power-BI/main/Sales%20Dashboard_page-0001.jpg',
    featured: false,
  },
  {
    id: 7,
    title: 'Global Warehousing & Logistics Analysis',
    category: 'Data Analytics',
    shortDesc:
      'Warehouse operations dashboard tracking daily demand, stock levels, turnover and stock-out rate across categories and regions.',
    problem:
      'Warehouse operations teams needed a single view of inventory velocity — current stock levels, daily demand, category performance and stock-out frequency — to prevent costly out-of-stock events and plan seasonal capacity.',
    solution:
      'Built a Power BI dashboard combined with a Python notebook for deeper exploratory analysis. Tracks daily demand curves, turnover ratios, stock-out rate and seasonal trends by product category, giving planners the signals needed to rebalance inventory before stock-outs happen.',
    tech: ['Power BI', 'Python', 'Jupyter', 'Data Visualization', 'Pandas'],
    outcomes: [
      'Unified inventory KPIs — daily demand, stock levels, turnover and stock-out rate — in a single view',
      'Seasonal and category-level trend analysis to support rebalancing decisions',
      'Supporting Python notebook for ad-hoc exploration beyond the dashboard',
      'Reduced reliance on scattered spreadsheet reports for inventory decisions',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Global-Warehousing-Logistics-Analysis',
    liveUrl: '',
    featured: false,
  },

  // ── Data Engineering ───────────────────────────────────────────────────────
  {
    id: 19,
    title: 'CFPB Consumer Complaints Analytics — Microsoft Fabric',
    category: 'Data Engineering',
    shortDesc:
      'End-to-end data engineering project built on Microsoft Fabric — Kaggle ingestion, Medallion architecture (Bronze/Silver/Gold), PySpark transforms, dimensional modelling, and a 3-page Power BI report.',
    problem:
      'Consumer Financial Protection Bureau (CFPB) complaint data — over 900k records — is messy: mixed date formats, invalid date sequences, non-standard product/issue categories and free-text narratives. The goal was to take raw Kaggle-ingested data through a governed pipeline to a decision-ready Power BI report covering complaint volume, drivers and resolution performance.',
    solution:
      'Built the full Microsoft Fabric stack: Kaggle API ingestion into a Bronze Lakehouse, a PySpark Bronze→Silver notebook (profiling, validation, standardisation, date-sequence quarantine, narrative drop), a Gold Warehouse with star-schema DDL + a full-refresh stored procedure, semantic model with Total Complaints / Timely Response % / Dispute % / Avg Days measures, and a 3-page Power BI report. The whole flow is orchestrated by a Fabric end-to-end Data Pipeline (`pl_cfpb_end2end`).',
    tech: ['Microsoft Fabric', 'PySpark', 'SQL', 'Power BI', 'Fabric Data Factory', 'Lakehouse', 'Warehouse', 'Delta', 'Kaggle API'],
    outcomes: [
      'Silver processing run: 896,931 clean records + 7,052 quarantined (invalid date sequences)',
      'Gold star schema — 1 fact table + 7 dimensions (date · product · issue · company · location · channel · response)',
      '3-page Power BI report: Complaints Overview · Complaint Drivers · Response & Resolution',
      'Single orchestrated Fabric pipeline covers ingestion → Silver notebook → endpoint refresh → Gold load → semantic-model refresh',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/microsoft-fabric-cfpb-analytics',
    liveUrl: '',
    image: 'https://raw.githubusercontent.com/Maira-Nawaz/microsoft-fabric-cfpb-analytics/main/docs/images/dashboard-overview.jpg',
    featured: true,
    showcase: true,
  },
  {
    id: 14,
    title: 'End-to-End Data Platform (Client Engagement)',
    category: 'Data Engineering',
    shortDesc:
      'Full-stack data engineering work for a service-based startup — ingestion, ETL/ELT pipelines, cloud warehouse design, and the downstream BI dashboards built on top.',
    problem:
      'A service-based startup needed reliable data flow from operational applications, databases and third-party tools into a single analytics layer. Reporting was previously built from ad-hoc exports — slow, broken often, and impossible to trust for business decisions.',
    solution:
      'Designed and built the full pipeline end-to-end: source-system ingestion, transformation layer in BigQuery and Snowflake, star-schema data modelling, scheduled refreshes, and automated data-quality checks. Then built the BI layer — Power BI, Looker Studio and Metabase dashboards — directly on the warehouse so decision-makers get a single trusted source of truth.',
    tech: ['BigQuery', 'Snowflake', 'SQL', 'Python', 'GCP', 'Power BI', 'Looker Studio', 'Metabase', 'ETL / ELT'],
    outcomes: [
      'Replaced ad-hoc exports with reliable, scheduled data refreshes',
      'Designed star-schema warehouse model that scales with new sources',
      'Automated data-quality checks catch issues before they reach dashboards',
      'Unified BI layer — Power BI, Looker Studio and Metabase — on a single warehouse',
    ],
    githubUrl: '',
    liveUrl: '',
    confidential: true,
    featured: true,
  },
  {
    id: 15,
    title: 'KPI Reporting Automation (Client Engagement)',
    category: 'Data Engineering',
    shortDesc:
      'Automated KPI-reporting system built for business and marketing stakeholders — scheduled data pulls, calculated metrics, and refreshed dashboards without manual work.',
    problem:
      'A client\'s team was spending hours each week preparing stakeholder reports by hand — pulling data from multiple tools, calculating KPIs in spreadsheets, and refreshing dashboards. The work was repetitive, error-prone, and pushed real analysis to the back of the queue.',
    solution:
      'Built scheduled data pipelines that ingest from source systems, materialise KPI tables in the warehouse (CTR, ROAS, conversion, retention, revenue by segment), and refresh dashboards automatically. Added pipeline scheduling, failure alerts and data-quality guards so the whole flow runs unattended.',
    tech: ['SQL', 'Python', 'BigQuery', 'Power BI', 'DAX', 'Data Modeling', 'Pipeline Scheduling'],
    outcomes: [
      'Replaced manual weekly reporting with an unattended scheduled pipeline',
      'KPI definitions centralised in the warehouse — one source of truth across dashboards',
      'Failure alerts and data-quality guards prevent broken reports reaching stakeholders',
      'Team time redirected from report assembly to actual analysis',
    ],
    githubUrl: '',
    liveUrl: '',
    confidential: true,
    featured: false,
  },
  {
    id: 8,
    title: 'Customer Segmentation on Online Retail',
    category: 'Data Engineering',
    shortDesc:
      'SQL-based customer analysis on real transactional retail data — segmenting buyers, detecting return patterns, and surfacing peak purchase windows.',
    problem:
      'The marketing team needed to understand customer behaviour across a large transactional dataset — who the high-value buyers were, which products drove returns, and when customers actually bought — in order to prioritise retention and reduce operational loss.',
    solution:
      'Built a SQL-only analytics layer over the UCI Online Retail dataset covering order-value distribution, customer segmentation by frequency and spend, basket-pair analysis, country-level revenue, peak-hour patterns, and return-rate detection by product.',
    tech: ['SQL', 'Data Analysis', 'Transactional Data', 'Window Functions'],
    outcomes: [
      'Identified top 5 highest-spending customers and the single-purchase cohort for re-engagement campaigns',
      'Mapped revenue concentration — UK, Netherlands and Germany as the top three markets',
      'Surfaced products with abnormally high return rates for quality / listing investigation',
      'Found peak purchasing between 9am–3pm on weekdays — informs campaign timing',
    ],
    githubUrl: 'https://github.com/Maira-Nawaz/Customer-Segmentation-using-SQL',
    liveUrl: '',
    featured: false,
  },
];

// All testimonials are real and verified.
// sourceUrl links to the public profile / review where the quote originated.
export const testimonials = [
  {
    id: 1,
    quote:
      "I had the pleasure of working with Maira on a recent project where she handled the complete automation and data integration process. She successfully built and integrated both Power BI and Excel dashboards, delivering clear, insightful, and highly functional reporting systems. Maira is extremely knowledgeable and detail-oriented when it comes to automation and data visualisation. Her ability to understand requirements and translate them into efficient, user-friendly solutions truly stands out.",
    name: 'Rooma Faheem',
    designation: 'Top Rated Upwork Freelancer · Data Analyst & BI Developer',
    project: 'Dashboard Automation & Data Integration',
    platform: 'LinkedIn',
    rating: 5,
    sourceUrl: 'https://www.linkedin.com/in/mairanawaz/',
  },
  {
    id: 2,
    quote:
      "Working with Maira was a great experience. She was professional, knowledgeable, patient, and well-prepared throughout the training sessions. She explained complex concepts clearly and provided practical examples that made the learning process easier and more effective. Her communication was excellent, and she was always supportive and responsive to questions. I would highly recommend her to anyone looking for quality training.",
    name: 'Verified Upwork Client',
    designation: 'Business Analytics Training',
    project: 'Tutor · Business Analytics',
    platform: 'Upwork',
    rating: 5,
    sourceUrl: 'https://www.upwork.com/freelancers/~016f4cabf041cd6677',
  },
  {
    id: 3,
    quote:
      "I had a great experience working with Maira as a Mathematics for Business tutor. She is knowledgeable, professional, patient, and well-prepared. She explains mathematical concepts clearly, using practical business examples that make complex topics easier to understand. Her teaching approach is structured, interactive, and focused on ensuring a strong understanding of the material. I highly recommend Maira to anyone looking for a reliable and skilled Mathematics or Business Mathematics tutor.",
    name: 'Verified Upwork Client',
    designation: 'Business Mathematics Tutoring',
    project: 'Tutor · Mathematics for Business',
    platform: 'Upwork',
    rating: 5,
    sourceUrl: 'https://www.upwork.com/freelancers/~016f4cabf041cd6677',
  },
  {
    id: 4,
    quote:
      "I had an excellent session with Maira. Transitioning from a non-data background like Agriculture can be overwhelming, but Maira provided the exact perspective I needed. Because of her experience in data, she made the journey feel doable instead of scary. I'm walking away with much more confidence in my transition and a clear sense of direction.",
    name: 'Muhammad Zeeshan',
    designation: 'Career switcher · Agriculture → Data',
    project: '1:1 Mentoring Session',
    platform: 'Topmate',
    rating: 5,
    sourceUrl: 'https://topmate.io/maira_nawaz',
  },
  {
    id: 5,
    quote:
      "A really valuable and insightful session with Maira. She provided clear, practical guidance and addressed my concerns with a lot of clarity — especially around managing data analytics alongside a CS degree. I appreciated how she shared advice from her own recent experience, which made the discussion very relatable and realistic. The session helped me gain confidence and a clearer direction on what to focus on next.",
    name: 'Ariba',
    designation: 'CS student · aspiring Data Analyst',
    project: '1:1 Mentoring Session',
    platform: 'Topmate',
    rating: 5,
    sourceUrl: 'https://topmate.io/maira_nawaz',
  },
];

export const experience = [];

export const certifications = [];

export const mentoring = {
  headline: 'Learn, Build & Grow With Me',
  subline: 'Practical guidance for aspiring data professionals — no fluff, just real skills.',
  philosophy:
    "I believe the fastest way to learn data is by building things that matter. My approach skips unnecessary theory and focuses on practical skills, real-world tools, and the kind of thinking that actually gets you hired or helps you deliver in a data role.",
  // Verified impact — sourced from public Topmate profile
  impact: [
    { value: '100+', label: 'Mentees guided',    sub: 'beginners · career switchers' },
    { value: '4.8★', label: 'Average rating',     sub: 'across 24 verified ratings' },
    { value: '23',   label: 'Written testimonials', sub: 'on Topmate' },
  ],
  whoIHelp: [
    { label: 'Beginners entering Data', desc: 'No experience? I\'ll help you find your starting point and build momentum.' },
    { label: 'Aspiring Data Analysts', desc: 'Learn SQL, Power BI, and data storytelling through hands-on projects.' },
    { label: 'Power BI Learners', desc: 'From basic reports to DAX, data models, and professional-grade dashboards.' },
    { label: 'Career Switchers', desc: 'Navigating a transition into data? I\'ll help you structure your learning and your story.' },
  ],
  topics: ['Data Analytics', 'Power BI & DAX', 'SQL', 'Python for Data', 'Career Roadmaps', 'Project Reviews', 'Portfolio Building'],
  topmateUrl: 'https://topmate.io/maira_nawaz',
};

export const navLinks = [
  { label: 'About',         href: '#about' },
  { label: 'Skills',        href: '#skills' },
  { label: 'Projects',      href: '#projects' },
  { label: 'Testimonials',  href: '#testimonials' },
  { label: 'Mentoring',     href: '#mentoring' },
  { label: 'Contact',       href: '#contact' },
];

import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Layout,
  Search,
  Server,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { PageId } from './Navbar';
import { SectionReveal } from './SectionReveal';
import { StageDrawer, WorkflowStageDetail } from './StageDrawer';

interface SkillProof {
  summary: string;
  appliedIn: { label: string; target: PageId }[];
}

const SKILL_PROOFS: Record<string, SkillProof> = {
  'Gemini API': {
    summary:
      'Powering classification agents, RAG solution drafting, and deterministic-fallback career assistants.',
    appliedIn: [
      { label: 'ResolveAI (~97% classification accuracy)', target: 'projects' },
      { label: 'MentorMesh AI Career Assistant', target: 'projects' },
    ],
  },
  'Supervised Learning': {
    summary:
      'End-to-end data cleaning, feature engineering, model training, and evaluation on sustainability datasets.',
    appliedIn: [
      { label: 'E-Waste Classification (89%+ accuracy)', target: 'projects' },
      { label: 'Edunet Foundation – AICTE Internship', target: 'experience' },
    ],
  },
  Classification: {
    summary:
      'Multi-category support ticket triage across 8+ categories and e-waste category prediction.',
    appliedIn: [
      { label: 'ResolveAI Ticket Classification', target: 'projects' },
      { label: 'E-Waste Classification Model', target: 'projects' },
    ],
  },
  NLP: {
    summary:
      'Intent categorization, TF-IDF vectorization, cosine similarity matching, and FTS5 retrieval.',
    appliedIn: [
      { label: 'ResolveAI RAG Pipeline', target: 'projects' },
      { label: 'MentorMesh Semantic Matcher', target: 'projects' },
    ],
  },
  'Computer Vision': {
    summary:
      'Real-world visual model development, preprocessing, and optimization for AI-eyewear products.',
    appliedIn: [{ label: 'Linexvision AI-Eyewear Pvt. Ltd.', target: 'experience' }],
  },
  'Deep Learning': {
    summary:
      'B.Tech specialization coursework and applied neural modeling for visual and language tasks.',
    appliedIn: [
      { label: 'B.Tech AI, ML & Deep Learning (TMU)', target: 'about' },
      { label: 'Linexvision AI-Eyewear Pvt. Ltd.', target: 'experience' },
    ],
  },
  OpenCV: {
    summary:
      'Image preprocessing, frame manipulation, and computer-vision pipelines for real-world hardware tasks.',
    appliedIn: [{ label: 'Linexvision AI-Eyewear Pvt. Ltd.', target: 'experience' }],
  },
  YOLOv8: {
    summary:
      'Real-time object detection workflows within computer vision experimentation and product R&D.',
    appliedIn: [{ label: 'Linexvision AI-Eyewear Pvt. Ltd.', target: 'experience' }],
  },
  'scikit-learn': {
    summary:
      'Core modeling library for supervised classification, preprocessing pipelines, and cross-validation.',
    appliedIn: [
      { label: 'E-Waste Classification (89%+ accuracy)', target: 'projects' },
      { label: 'Edunet Foundation – AICTE Internship', target: 'experience' },
    ],
  },
  pandas: {
    summary: 'Structured tabular preprocessing, cleaning, and feature engineering for ML models.',
    appliedIn: [{ label: 'E-Waste Classification Pipeline', target: 'projects' }],
  },
  NumPy: {
    summary: 'Numerical array transformations, sliding-window telemetry math, and feature computation.',
    appliedIn: [{ label: 'E-Waste Classification Pipeline', target: 'projects' }],
  },
  'TensorFlow (basic)': {
    summary: 'Foundational neural-network training and deep-learning model experimentation.',
    appliedIn: [{ label: 'B.Tech AI, ML & Deep Learning (TMU)', target: 'about' }],
  },
  Python: {
    summary:
      'Primary engineering language across FastAPI services, ML pipelines, agent orchestration, and OpenEnv.',
    appliedIn: [
      { label: 'ResolveAI & SupportTicketEnv', target: 'projects' },
      { label: 'LifeLink AI & E-Waste Classification', target: 'projects' },
    ],
  },
  'C++': {
    summary: 'Algorithmic problem solving, data structures, and systems fundamentals.',
    appliedIn: [{ label: 'Core Engineering Foundation', target: 'about' }],
  },
  'React.js': {
    summary:
      'Component-based interfaces, interactive dashboards, RBAC portals, and real-time telemetry views.',
    appliedIn: [
      { label: 'Ready Wealth Pvt. Ltd. Internship', target: 'experience' },
      { label: 'LifeLink AI (ResQPulse) & MentorMesh', target: 'projects' },
    ],
  },
  'Tailwind CSS': {
    summary: 'Design-system styling, responsive layouts, and custom utility-driven UI architecture.',
    appliedIn: [
      { label: 'Ready Wealth Pvt. Ltd. Internship', target: 'experience' },
      { label: 'LifeLink AI (ResQPulse) Frontend', target: 'projects' },
    ],
  },
  HTML5: {
    summary: 'Semantic, accessible document structure across production web interfaces.',
    appliedIn: [{ label: 'Ready Wealth Pvt. Ltd. Internship', target: 'experience' }],
  },
  CSS3: {
    summary: 'Responsive layout systems, keyframe animations, and visual polish.',
    appliedIn: [{ label: 'Ready Wealth Pvt. Ltd. Internship', target: 'experience' }],
  },
  FastAPI: {
    summary:
      'High-speed Python REST APIs, JWT/OAuth guards, async background tasks, and OpenEnv endpoints.',
    appliedIn: [
      { label: 'ResolveAI Backend Orchestrator', target: 'projects' },
      { label: 'LifeLink AI & SupportTicketEnv', target: 'projects' },
    ],
  },
  'Node.js': {
    summary: 'Server-side JavaScript services and full-stack application development.',
    appliedIn: [{ label: 'Full Stack Developer Certification', target: 'achievements' }],
  },
  'Express.js': {
    summary: 'RESTful route structuring, middleware, and backend API engineering.',
    appliedIn: [{ label: 'Full Stack Developer Certification', target: 'achievements' }],
  },
  SQLite: {
    summary:
      'Relational persistence paired with FTS5 full-text search indexing for low-latency RAG retrieval.',
    appliedIn: [
      { label: 'ResolveAI (FTS5 Top-3 KB, ~35% faster)', target: 'projects' },
      { label: 'LifeLink AI Escalation Store', target: 'projects' },
    ],
  },
  MongoDB: {
    summary: 'Document-oriented NoSQL schema design for flexible full-stack web applications.',
    appliedIn: [{ label: 'Full Stack Developer Certification', target: 'achievements' }],
  },
  MySQL: {
    summary: 'Structured relational queries, schema modeling, and data integrity.',
    appliedIn: [{ label: 'Full Stack & Database Foundations', target: 'about' }],
  },
  Streamlit: {
    summary:
      'Multi-page Customer & Agent portals with role-guarded views and 4-second live ticket auto-polling.',
    appliedIn: [{ label: 'ResolveAI Dual Portals', target: 'projects' }],
  },
  Docker: {
    summary: 'Reproducible containerized environments for FastAPI APIs, OpenEnv benchmarks, and Compose.',
    appliedIn: [
      { label: 'SupportTicketEnv Dockerfile', target: 'projects' },
      { label: 'MentorMesh AI Docker Compose', target: 'projects' },
    ],
  },
  Git: {
    summary: 'Branching, pull requests, and clean version-controlled engineering workflows.',
    appliedIn: [{ label: 'All Public GitHub Repositories', target: 'projects' }],
  },
  GitHub: {
    summary: 'Repository management, documentation, and collaborative code integration.',
    appliedIn: [{ label: 'Prakharporwal120 Repositories', target: 'projects' }],
  },
  Firebase: {
    summary: 'Authentication and real-time backend services for rapid full-stack prototyping.',
    appliedIn: [{ label: 'Full Stack Prototyping Stack', target: 'about' }],
  },
  Razorpay: {
    summary: 'Payment gateway integration capability for transactional web applications.',
    appliedIn: [{ label: 'Full Stack Developer Toolkit', target: 'achievements' }],
  },
};

const WORKFLOW_STAGES: WorkflowStageDetail[] = [
  {
    step: '01',
    title: 'Data & Vision',
    subtitle: 'Ingestion, cleaning, feature engineering & visual perception',
    stack: ['Python', 'pandas', 'NumPy', 'OpenCV', 'YOLOv8'],
    desc: 'Cleaning raw inputs, engineering discriminative features, and running real-world visual detection and sensor telemetry preprocessing before modeling.',
    flow: {
      input: 'Raw CSVs, camera frames & tri-axial IMU telemetry',
      process: 'Preprocessing, normalization, OpenCV/YOLOv8 & sliding windows',
      output: 'Clean feature vectors & structured detection signals',
    },
    highlights: [
      'Performed data preprocessing, cleaning, and feature engineering for real-world computer vision eyewear applications at Linexvision AI-Eyewear.',
      'Built structured tabular preprocessing and feature engineering pipelines with pandas and NumPy for e-waste classification.',
      'Processed tri-axial accelerometer & gyroscope streams in LifeLink AI (ResQPulse) using sliding-window fall-detection thresholds (<0.55g freefall, >2.8g impact peak).',
    ],
    realExamples: [
      {
        title: 'Linexvision AI-Eyewear Pvt. Ltd. (Govt. Funded Startup)',
        detail: 'Computer vision model optimization, data preprocessing, and production eyewear AI integration.',
        target: 'experience',
      },
      {
        title: 'E-Waste Classification — ML Sustainability Model',
        detail: 'Feature engineering and supervised data pipeline adopted under AICTE sustainability guidelines.',
        target: 'projects',
      },
    ],
  },
  {
    step: '02',
    title: 'ML & Agentic AI',
    subtitle: 'Supervised models, RAG grounding & multi-step LLM orchestration',
    stack: ['Gemini API', 'scikit-learn', 'NLP', 'SQLite', 'Supervised Learning'],
    desc: 'Training accurate supervised classifiers and orchestrating multi-step agentic LLM workflows (classify → RAG retrieve → human approve) with deterministic fallbacks.',
    flow: {
      input: 'Structured features, support tickets & KB documents',
      process: 'Classification Agent, FTS5 / TF-IDF retrieval & Gemini synthesis',
      output: 'Grounded responses, category predictions & confidence reasoning',
    },
    highlights: [
      'Built ResolveAI end-to-end agentic LLM pipeline using Gemini API, achieving ~97% ticket classification accuracy across 8+ tested support categories.',
      'Implemented SQLite FTS5 knowledge-base retrieval (top-3 articles per ticket) reducing drafting latency by ~35% while grounding responses.',
      'Achieved 89%+ accuracy on supervised e-waste classification using scikit-learn, and added transparent TF-IDF/cosine RAG retrieval in MentorMesh AI.',
    ],
    realExamples: [
      {
        title: 'ResolveAI — Agentic LLM Customer Support System',
        detail: 'Classify → RAG draft → human approve pipeline with ~97% accuracy and 5-state lifecycle.',
        target: 'projects',
      },
      {
        title: 'SupportTicketEnv — OpenEnv Evaluation Testbed',
        detail: 'Deterministic 0.0–1.0 reward grading across 25 edge-case customer support episodes.',
        target: 'projects',
      },
    ],
  },
  {
    step: '03',
    title: 'APIs & Persistence',
    subtitle: 'Role-guarded FastAPI / Node backends, auth & real-time state',
    stack: ['FastAPI', 'Node.js', 'Express.js', 'SQLite', 'MongoDB'],
    desc: 'Exposing asynchronous REST and WebSocket endpoints secured with JWT & Google OAuth, paired with state machines and durable database persistence.',
    flow: {
      input: 'Authenticated client requests & background agent triggers',
      process: 'FastAPI routers, JWT/OAuth guards & SQLAlchemy / FTS5 queries',
      output: 'Consistent 5-state persistence, audit logs & real-time alerts',
    },
    highlights: [
      'Engineered dual role-guarded portals (Customer & Agent) in ResolveAI using FastAPI, Bearer JWT, Google OAuth, and background task orchestration.',
      'Built connectivity-aware alert routing & multi-tier escalation timers in LifeLink AI (WebSocket push, SIM800L SMS fallback, offline buffer flush).',
      'Designed clean OpenEnv REST endpoints (/reset, /step, /state) with Pydantic validation in SupportTicketEnv.',
    ],
    realExamples: [
      {
        title: 'LifeLink AI (ResQPulse) Backend',
        detail: 'FastAPI + SQLAlchemy + WebSockets + RBAC verified by 16 automated pytest scenarios.',
        target: 'projects',
      },
      {
        title: 'MentorMesh AI Backend',
        detail: 'FastAPI service layer with deterministic LLM fallback adapters and 50 passing pytest tests.',
        target: 'projects',
      },
    ],
  },
  {
    step: '04',
    title: 'UI & Deployment',
    subtitle: 'Responsive React interfaces, Streamlit portals & Docker ops',
    stack: ['React.js', 'Tailwind CSS', 'Streamlit', 'Docker', 'Git'],
    desc: 'Translating system outputs into fast, accessible, component-based user interfaces and packaging services with Docker for reproducible deployment.',
    flow: {
      input: 'API telemetry, agent drafts & design specifications',
      process: 'React + Tailwind UI components, Streamlit polling & Docker builds',
      output: 'Production web apps & containerized full-stack services',
    },
    highlights: [
      'Developed responsive, component-based UI features using React.js, Tailwind CSS, HTML5, and CSS3 during the Ready Wealth Pvt. Ltd. internship.',
      'Built multi-page Customer Portal and Agent Command Center in Streamlit with 4-second live auto-polling for ResolveAI.',
      'Containerized backend/frontend services with Docker and Docker Compose in MentorMesh AI and SupportTicketEnv.',
    ],
    realExamples: [
      {
        title: 'Ready Wealth Pvt. Ltd. — Frontend Developer Intern',
        detail: 'Translating product designs into responsive, user-friendly React & Tailwind interfaces.',
        target: 'experience',
      },
      {
        title: 'MentorMesh AI & SupportTicketEnv Containers',
        detail: 'Dockerfiles, Nginx SPA/API proxy setup, and reproducible Compose workflows.',
        target: 'projects',
      },
    ],
  },
];

const CATEGORY_ICONS: Record<string, typeof Brain> = {
  'ai-ml': Brain,
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

interface SkillsPageProps {
  onNavigate: (page: PageId) => void;
}

export function SkillsPage({ onNavigate }: SkillsPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('Gemini API');
  const [highlightedStage, setHighlightedStage] = useState<number>(0);
  const [drawerStageIdx, setDrawerStageIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILL_CATEGORIES.filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .map((cat) => ({
        ...cat,
        items: q ? cat.items.filter((item) => item.toLowerCase().includes(q)) : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, query]);

  const activeProof: SkillProof = SKILL_PROOFS[selectedSkill] ?? {
    summary: 'Applied across machine learning, full-stack, and engineering workflows.',
    appliedIn: [{ label: 'View Projects & Repositories', target: 'projects' }],
  };

  const totalSkillsCount = SKILL_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <div
      className="relative min-h-screen text-[#111318] overflow-hidden"
      style={{
        backgroundColor: '#F3F3EF',
        backgroundImage:
          'linear-gradient(to right, rgba(17, 19, 24, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 19, 24, 0.065) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      {/* Top Editorial Masthead */}
      <section className="relative pt-10 sm:pt-14 pb-8 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#111318]/70 mb-2">
                <span className="text-[#E51924] font-semibold">03 · TECHNICAL ARSENAL</span>
                <span>/</span>
                <span>
                  {SKILL_CATEGORIES.length} DOMAINS · {totalSkillsCount} TOOLS
                </span>
              </div>

              <h1
                className="uppercase text-[#111318] leading-[0.86] tracking-[-0.015em]"
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                  fontSize: 'clamp(3.2rem, 7.5vw, 6.2rem)',
                }}
              >
                SKILLS &amp; <span className="text-[#E51924]">STACK</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#111318]/75 leading-relaxed">
                Click any technology chip below to inspect where it is actually applied across my
                internships and deployed GitHub projects — no arbitrary percentages, only verified
                implementation proof.
              </p>
            </div>

            <div className="w-full lg:w-[330px]">
              <label htmlFor="skill-search" className="sr-only">
                Filter technical skills
              </label>
              <div className="relative flex items-center rounded-2xl bg-white border-[1.5px] border-[#111318]/18 focus-within:border-[#E51924] shadow-sm transition-colors">
                <Search className="w-4 h-4 text-[#111318]/50 ml-3.5 shrink-0" />
                <input
                  id="skill-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter skill (e.g. FastAPI, YOLOv8)..."
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#111318] placeholder:text-[#111318]/45 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear skill filter"
                    className="mr-2.5 p-1 rounded-lg hover:bg-black/5 text-[#111318]/60"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Interactive "Skill → Real Proof" Inspector Banner */}
        <SectionReveal delay={0.06} className="mt-8">
          <div className="relative border-[1.5px] border-[#E51924] bg-white/92 backdrop-blur-md p-5 sm:p-6 shadow-[0_18px_40px_-20px_rgba(17,19,24,0.2)]">
            <span className="absolute -top-1.5 -left-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
            <span className="absolute -top-1.5 -right-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
            <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />
            <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 bg-white border-[1.5px] border-[#E51924]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E51924] text-white px-3 py-0.5 text-[11px] font-mono uppercase tracking-wider font-semibold">
                    <Sparkles className="w-3 h-3" />
                    Selected Skill Proof
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-bold text-[#111318]">
                    {selectedSkill}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#111318]/78 leading-relaxed">
                  {activeProof.summary}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-2 lg:items-end">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#111318]/50">
                  Verified Usage
                </p>
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {activeProof.appliedIn.map((proof) => (
                    <button
                      key={proof.label}
                      type="button"
                      onClick={() => onNavigate(proof.target)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#111318] hover:bg-[#E51924] text-white px-3.5 py-1.5 text-xs font-medium transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF858B]" />
                      <span>{proof.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Category Filter Chips */}
        <SectionReveal delay={0.1} className="mt-7 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
              activeCategory === 'all'
                ? 'bg-[#111318] text-white border-[#111318] shadow-sm'
                : 'bg-white/85 text-[#111318]/75 border-[#111318]/15 hover:border-[#E51924]'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#E51924] text-white border-[#E51924] shadow-sm'
                  : 'bg-white/85 text-[#111318]/75 border-[#111318]/15 hover:border-[#E51924]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </SectionReveal>

        {/* Interactive Skill Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-[#111318]/15 bg-white/90 p-10 text-center">
              <p className="font-display text-lg font-semibold text-[#111318]">
                No matching skills found for &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
                className="mt-3 rounded-full bg-[#E51924] text-white px-4 py-2 text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredCategories.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              const isAI = category.id === 'ai-ml';
              return (
                <SectionReveal
                  key={category.id}
                  delay={index * 0.05}
                  className={
                    isAI && activeCategory === 'all' && !query ? 'md:col-span-2 lg:col-span-2' : ''
                  }
                >
                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="h-full rounded-3xl border border-[#111318]/15 bg-white/92 backdrop-blur-md p-6 sm:p-7 shadow-[0_18px_40px_-24px_rgba(17,19,24,0.22)] hover:border-[#E51924]/50 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-2xl bg-[#E51924]/10 border border-[#E51924]/25 flex items-center justify-center text-[#E51924]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="font-display text-xl font-bold text-[#111318]">
                            {category.title}
                          </h2>
                          <p className="text-xs text-[#111318]/60">{category.subtitle}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#F3F3EF] border border-[#111318]/10 px-2.5 py-1 text-[11px] font-mono text-[#111318]/70">
                        {category.items.length} tools
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => {
                        const isSelected = selectedSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => setSelectedSkill(skill)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all ${
                              isSelected
                                ? 'bg-[#E51924] border-[#E51924] text-white shadow-sm scale-[1.03]'
                                : 'bg-[#F3F3EF]/85 border-[#111318]/12 text-[#111318]/88 hover:border-[#111318] hover:bg-white'
                            }`}
                          >
                            <span>{skill}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                </SectionReveal>
              );
            })
          )}
        </div>
      </section>

      {/* TORN-PAPER DARK STRIP: Click any Stage to open Side Pop-Up Drawer */}
      <section className="relative my-8 overflow-hidden">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14 text-[#101013] -mb-px"
          aria-hidden="true"
        >
          <polygon
            fill="currentColor"
            points="0,34 48,18 96,38 152,14 210,36 268,20 330,42 390,15 450,35 512,18 570,40 635,12 700,32 768,16 830,38 895,14 960,36 1024,18 1090,42 1152,16 1218,34 1280,14 1344,36 1400,20 1440,30 1440,56 0,56"
          />
        </svg>

        <div className="relative bg-[#101013] text-white py-12 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#EF232E]">
                  <Layers className="w-3.5 h-3.5" />
                  Production Blueprint
                </span>
                <h2
                  className="mt-2 uppercase text-white leading-none"
                  style={{
                    fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                    fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                  }}
                >
                  HOW MY STACK CONNECTS END-TO-END
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-white/65 max-w-md">
                Click any stage card to open a detailed side pop-up with architecture flow,
                practices, and verified implementations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isActive = highlightedStage === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => {
                      setHighlightedStage(idx);
                      setDrawerStageIdx(idx);
                    }}
                    className={`group text-left rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                      isActive
                        ? 'bg-[#E51924] border-[#E51924] text-white shadow-[0_18px_40px_-15px_rgba(229,25,36,0.65)]'
                        : 'bg-white/[0.04] border-white/12 text-white hover:border-[#EF232E]/65 hover:bg-white/[0.07]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono mb-3">
                        <span className={isActive ? 'text-white/90' : 'text-[#EF232E]'}>
                          STAGE {stage.step}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] opacity-80 group-hover:translate-x-0.5 transition-transform">
                          <span>Inspect</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold">{stage.title}</h3>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          isActive ? 'text-white/90' : 'text-white/65'
                        }`}
                      >
                        {stage.desc}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {stage.stack.map((item) => (
                        <span
                          key={item}
                          className={`rounded-lg px-2 py-0.5 text-[11px] font-mono ${
                            isActive ? 'bg-black/25 text-white' : 'bg-white/8 text-white/80'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14 text-[#101013] -mt-px"
          aria-hidden="true"
        >
          <polygon
            fill="currentColor"
            points="0,0 1440,0 1440,22 1388,42 1330,18 1268,40 1205,14 1142,36 1080,18 1018,44 956,16 892,38 828,14 764,34 700,18 638,42 572,14 508,36 444,16 382,40 318,18 254,38 192,16 128,42 64,20 0,32"
          />
        </svg>
      </section>

      <StageDrawer
        stages={WORKFLOW_STAGES}
        activeIndex={drawerStageIdx}
        onClose={() => setDrawerStageIdx(null)}
        onChangeIndex={(idx) => {
          setHighlightedStage(idx);
          setDrawerStageIdx(idx);
        }}
        onSelectSkill={(skill) => setSelectedSkill(skill)}
        onNavigate={onNavigate}
      />
    </div>
  );
}

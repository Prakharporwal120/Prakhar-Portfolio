import { ProjectItem } from '../data/portfolioData';

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  switch (type) {
    case 'resolveai':
      return (
        <div className="relative rounded-2xl bg-[#11182E] border border-white/10 p-4 sm:p-5 overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50 mb-4">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#67E8F9]" />
              AGENTIC PIPELINE · 5-STATE MACHINE
            </span>
            <span className="text-[#67E8F9]">SQLite FTS5 + Gemini</span>
          </div>

          {/* Pipeline Stages */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
            <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
              <p className="text-[10px] font-mono text-[#A78BFA] uppercase">01 · Classify</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">Gemini Triage</p>
              <p className="mt-1 text-[11px] text-white/60">~97% accuracy · 8+ categories</p>
            </div>
            <div className="rounded-xl bg-white/[0.05] border border-[#3B82F6]/35 p-3">
              <p className="text-[10px] font-mono text-[#67E8F9] uppercase">02 · Retrieve</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">RAG Draft</p>
              <p className="mt-1 text-[11px] text-white/60">Top-3 KB · ~35% faster</p>
            </div>
            <div className="rounded-xl bg-white/[0.05] border border-[#8B5CF6]/40 p-3">
              <p className="text-[10px] font-mono text-[#C084FC] uppercase">03 · Verify</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">Human Approve</p>
              <p className="mt-1 text-[11px] text-white/60">Agent Command Center</p>
            </div>
          </div>

          {/* State Flow Pill Strip */}
          <div className="rounded-xl bg-black/30 border border-white/8 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono">
            <span className="text-white/60">open</span>
            <span className="text-[#8B5CF6]">→</span>
            <span className="text-[#A78BFA]">classifying</span>
            <span className="text-[#8B5CF6]">→</span>
            <span className="text-[#67E8F9]">drafting</span>
            <span className="text-[#8B5CF6]">→</span>
            <span className="text-amber-300">pending_review</span>
            <span className="text-[#8B5CF6]">→</span>
            <span className="text-emerald-300 font-semibold">resolved</span>
          </div>
        </div>
      );

    case 'ewaste':
      return (
        <div className="relative rounded-2xl bg-white/85 border border-[#3B82F6]/18 p-4 overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#1E40AF]/70 mb-3">
            <span>SUPERVISED ML PIPELINE</span>
            <span className="font-semibold text-[#1D4ED8]">89%+ Accuracy</span>
          </div>
          <svg viewBox="0 0 360 110" className="w-full h-24" aria-hidden="true">
            <rect x="8" y="25" width="76" height="54" rx="12" fill="#E9F2FF" stroke="#3B82F6" strokeOpacity="0.35" />
            <text x="46" y="49" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0B1020">Raw Data</text>
            <text x="46" y="64" textAnchor="middle" fontSize="8.5" fill="#475569">pandas / NumPy</text>

            <path d="M88 52 H118" stroke="#3B82F6" strokeWidth="1.8" strokeDasharray="3 3" />
            <polygon points="118,48 125,52 118,56" fill="#3B82F6" />

            <rect x="128" y="25" width="96" height="54" rx="12" fill="#EEEAFE" stroke="#8B5CF6" strokeOpacity="0.35" />
            <text x="176" y="49" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0B1020">Features + Fit</text>
            <text x="176" y="64" textAnchor="middle" fontSize="8.5" fill="#475569">scikit-learn</text>

            <path d="M228 52 H258" stroke="#8B5CF6" strokeWidth="1.8" strokeDasharray="3 3" />
            <polygon points="258,48 265,52 258,56" fill="#8B5CF6" />

            <rect x="268" y="25" width="84" height="54" rx="12" fill="#0B1020" />
            <text x="310" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#67E8F9">89%+ Acc</text>
            <text x="310" y="64" textAnchor="middle" fontSize="8.5" fill="#E2E8F0">AICTE Adopted</text>
          </svg>
        </div>
      );

    case 'resqpulse':
      return (
        <div className="relative rounded-2xl bg-white/85 border border-[#8B5CF6]/20 p-4 overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6D28D9]/80 mb-2">
            <span>BIOMECHANICAL FALL TELEMETRY</span>
            <span>3-Tier Routing</span>
          </div>
          <svg viewBox="0 0 360 95" className="w-full h-24" aria-hidden="true">
            <line x1="10" y1="62" x2="350" y2="62" stroke="#CBD5E1" strokeDasharray="3 3" strokeWidth="1" />
            <path
              d="M10 62 L55 58 L80 65 L115 60 L145 78 L175 16 L195 72 L225 60 L270 61 L350 61"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="145" cy="78" r="3.5" fill="#3B82F6" />
            <text x="145" y="91" textAnchor="middle" fontSize="8" fill="#1E40AF">&lt;0.55g Freefall</text>
            <circle cx="175" cy="16" r="4" fill="#EF4444" />
            <text x="180" y="13" textAnchor="start" fontSize="8.5" fontWeight="700" fill="#B91C1C">&gt;2.8g Impact</text>
            <rect x="242" y="16" width="106" height="28" rx="8" fill="#0B1020" />
            <text x="295" y="33" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#67E8F9">WS → SMS → Queue</text>
          </svg>
        </div>
      );

    case 'mentormesh':
      return (
        <div className="rounded-xl bg-[#FAF9F6] border border-black/8 p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[10px] font-mono uppercase text-[#8B5CF6]">TF-IDF + Cosine RAG</p>
            <p className="text-xs font-semibold text-[#0B1020]">Explainable Skill-Gap &amp; Match Engine</p>
          </div>
          <span className="rounded-lg bg-[#EEEAFE] text-[#6D28D9] px-2.5 py-1 text-[11px] font-mono font-semibold shrink-0">
            50 pytest ✓
          </span>
        </div>
      );

    case 'ticketenv':
      return (
        <div className="rounded-xl bg-white/85 border border-[#3B82F6]/20 p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[10px] font-mono uppercase text-[#3B82F6]">OpenEnv Agent Benchmark</p>
            <p className="text-xs font-semibold text-[#0B1020]">/reset → /step → Grader (0.0–1.0)</p>
          </div>
          <span className="rounded-lg bg-[#0B1020] text-[#67E8F9] px-2.5 py-1 text-[11px] font-mono shrink-0">
            25 Tickets
          </span>
        </div>
      );

    case 'khojmitra':
      return (
        <div className="rounded-xl bg-white/85 border border-[#8B5CF6]/20 p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[10px] font-mono uppercase text-[#8B5CF6]">Verified Recovery</p>
            <p className="text-xs font-semibold text-[#0B1020]">AI Item Matching &amp; Secure Handover</p>
          </div>
          <span className="rounded-lg bg-[#EEEAFE] text-[#6D28D9] px-2.5 py-1 text-[11px] font-mono shrink-0">
            Architecture
          </span>
        </div>
      );
  }
}

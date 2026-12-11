import { useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

const RESOLVE_STATES = [
  { id: 'open', label: 'open', note: 'Customer submits ticket via Streamlit Portal' },
  { id: 'classifying', label: 'classifying', note: 'Gemini Classification Agent (~97% acc.)' },
  { id: 'drafting', label: 'drafting', note: 'SQLite FTS5 top-3 KB + RAG draft (-35% latency)' },
  { id: 'pending_review', label: 'pending_review', note: 'Human-in-the-loop Agent Command Center' },
  { id: 'resolved', label: 'resolved', note: 'Approved response synced via 4s polling' },
];

const RESQ_MODES = [
  { id: 'ONLINE', label: 'ONLINE', detail: 'Real-time WebSocket + FCM Internet Push' },
  { id: 'CELLULAR', label: 'INTERNET_DOWN', detail: 'SIM800L AT-command Cellular SMS Fallback' },
  { id: 'OFFLINE', label: 'NO_NETWORK', detail: 'Wearable Local Queue Buffer + Auto-Flush' },
];

const CRUD_OPS = [
  { id: 'CREATE', label: 'CREATE', detail: 'Add typed student name & email to state' },
  { id: 'READ', label: 'READ', detail: 'Render live student directory records' },
  { id: 'UPDATE', label: 'UPDATE', detail: 'Edit selected record inline & save changes' },
  { id: 'DELETE', label: 'DELETE', detail: 'Remove student record instantly from list' },
];

export function ProjectVisual({
  type,
  interactive = false,
}: {
  type: ProjectItem['visualType'];
  interactive?: boolean;
}) {
  const [resolveStep, setResolveStep] = useState(2);
  const [resqMode, setResqMode] = useState(0);
  const [crudOp, setCrudOp] = useState(0);

  switch (type) {
    case 'resolveai':
      return (
        <div
          className="relative rounded-2xl bg-[#0D0D13] border border-white/12 p-4 sm:p-5 overflow-hidden shadow-[0_18px_36px_-18px_rgba(0,0,0,0.8)]"
          style={{ transform: 'translateZ(22px)' }}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-white/55 mb-4">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#EF232E] animate-pulse" />
              AGENTIC PIPELINE · 5-STATE MACHINE
            </span>
            <span className="text-[#FF858B]">SQLite FTS5 + Gemini</span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 shadow-inner transition-transform duration-300 hover:-translate-y-0.5">
              <p className="text-[10px] font-mono text-[#EF232E] uppercase">01 · Classify</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">Gemini Triage</p>
              <p className="mt-1 text-[11px] text-white/60">~97% acc. · 8+ categories</p>
            </div>
            <div className="rounded-xl bg-white/[0.05] border border-[#E51924]/40 p-3 shadow-inner transition-transform duration-300 hover:-translate-y-0.5">
              <p className="text-[10px] font-mono text-[#FF858B] uppercase">02 · Retrieve</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">RAG Draft</p>
              <p className="mt-1 text-[11px] text-white/60">Top-3 KB · ~35% faster</p>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/15 p-3 shadow-inner transition-transform duration-300 hover:-translate-y-0.5">
              <p className="text-[10px] font-mono text-white/75 uppercase">03 · Verify</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">Human Approve</p>
              <p className="mt-1 text-[11px] text-white/60">Agent Command Center</p>
            </div>
          </div>

          {interactive ? (
            <div className="space-y-2">
              <div className="rounded-xl bg-black/55 border border-white/10 p-1.5 flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-[11px] font-mono">
                {RESOLVE_STATES.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setResolveStep(idx);
                    }}
                    className={`px-2 py-1 rounded-lg transition-colors ${
                      resolveStep === idx
                        ? 'bg-[#E51924] text-white font-semibold'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] font-mono text-[#FF858B] px-1">
                State [{RESOLVE_STATES[resolveStep].label}]: {RESOLVE_STATES[resolveStep].note}
              </p>
            </div>
          ) : (
            <div className="rounded-xl bg-black/50 border border-white/8 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono">
              <span className="text-white/60">open</span>
              <span className="text-[#EF232E]">→</span>
              <span className="text-white/85">classifying</span>
              <span className="text-[#EF232E]">→</span>
              <span className="text-[#FF7077]">drafting</span>
              <span className="text-[#EF232E]">→</span>
              <span className="text-amber-300">pending_review</span>
              <span className="text-[#EF232E]">→</span>
              <span className="text-emerald-300 font-semibold">resolved</span>
            </div>
          )}
        </div>
      );

    case 'ewaste':
      return (
        <div
          className="relative rounded-2xl bg-[#0D0D13] border border-white/12 p-4 overflow-hidden shadow-[0_18px_36px_-18px_rgba(0,0,0,0.8)]"
          style={{ transform: 'translateZ(22px)' }}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-white/60 mb-3">
            <span>SUPERVISED ML PIPELINE</span>
            <span className="font-semibold text-[#34D399]">89%+ Accuracy</span>
          </div>
          <svg viewBox="0 0 360 110" className="w-full h-24" aria-hidden="true">
            <rect x="8" y="25" width="76" height="54" rx="12" fill="#16161F" stroke="#ffffff" strokeOpacity="0.16" />
            <text x="46" y="49" textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">Raw Data</text>
            <text x="46" y="64" textAnchor="middle" fontSize="8.5" fill="#9CA3AF">pandas / NumPy</text>

            <path d="M88 52 H118" stroke="#34D399" strokeWidth="1.8" strokeDasharray="3 3" />
            <polygon points="118,48 125,52 118,56" fill="#34D399" />

            <rect x="128" y="25" width="96" height="54" rx="12" fill="#16161F" stroke="#34D399" strokeOpacity="0.45" />
            <text x="176" y="49" textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">Features + Fit</text>
            <text x="176" y="64" textAnchor="middle" fontSize="8.5" fill="#9CA3AF">scikit-learn</text>

            <path d="M228 52 H258" stroke="#34D399" strokeWidth="1.8" strokeDasharray="3 3" />
            <polygon points="258,48 265,52 258,56" fill="#34D399" />

            <rect x="268" y="25" width="84" height="54" rx="12" fill="#059669" />
            <text x="310" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">89%+ Acc</text>
            <text x="310" y="64" textAnchor="middle" fontSize="8.5" fill="#ECFDF5">AICTE Adopted</text>
          </svg>
        </div>
      );

    case 'resqpulse':
      return (
        <div
          className="relative rounded-2xl bg-[#0D0D13] border border-white/12 p-4 overflow-hidden shadow-[0_18px_36px_-18px_rgba(0,0,0,0.8)] space-y-2.5"
          style={{ transform: 'translateZ(22px)' }}
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-white/60">
            <span>BIOMECHANICAL FALL TELEMETRY</span>
            <span className="text-[#38BDF8]">16 pytest ✓</span>
          </div>
          <svg viewBox="0 0 360 95" className="w-full h-24" aria-hidden="true">
            <line x1="10" y1="62" x2="350" y2="62" stroke="#ffffff" strokeOpacity="0.14" strokeDasharray="3 3" strokeWidth="1" />
            <path
              d="M10 62 L55 58 L80 65 L115 60 L145 78 L175 16 L195 72 L225 60 L270 61 L350 61"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="145" cy="78" r="3.5" fill="#FFFFFF" />
            <text x="145" y="91" textAnchor="middle" fontSize="8" fill="#D1D5DB">&lt;0.55g Freefall</text>
            <circle cx="175" cy="16" r="4" fill="#EF232E" />
            <text x="182" y="13" textAnchor="start" fontSize="8.5" fontWeight="700" fill="#FF858B">&gt;2.8g Impact</text>
            <rect x="242" y="16" width="106" height="28" rx="8" fill="#161E31" stroke="#38BDF8" strokeOpacity="0.45" />
            <text x="295" y="33" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#7DD3FC">20s Cooldown</text>
          </svg>

          {interactive && (
            <div className="space-y-1.5">
              <div className="flex flex-wrap gap-1.5">
                {RESQ_MODES.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setResqMode(idx);
                    }}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono transition-colors ${
                      resqMode === idx
                        ? 'bg-[#38BDF8] text-[#07080D] font-semibold'
                        : 'bg-white/6 text-white/65 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] font-mono text-[#7DD3FC]">{RESQ_MODES[resqMode].detail}</p>
            </div>
          )}
        </div>
      );

    case 'mentormesh':
      return (
        <div
          className="rounded-xl bg-[#0D0D13] border border-white/12 p-3.5 flex items-center justify-between gap-3 shadow-lg"
          style={{ transform: 'translateZ(20px)' }}
        >
          <div className="space-y-1">
            <p className="text-[10px] font-mono uppercase text-[#A78BFA]">TF-IDF + Cosine RAG</p>
            <p className="text-xs font-semibold text-white">Explainable Skill-Gap &amp; Match Engine</p>
          </div>
          <span className="rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/35 text-[#C4B5FD] px-2.5 py-1 text-[11px] font-mono font-semibold shrink-0">
            50 pytest ✓
          </span>
        </div>
      );

    case 'ticketenv':
      return (
        <div
          className="rounded-xl bg-[#0D0D13] border border-white/12 p-3.5 flex items-center justify-between gap-3 shadow-lg"
          style={{ transform: 'translateZ(20px)' }}
        >
          <div className="space-y-1">
            <p className="text-[10px] font-mono uppercase text-[#38BDF8]">OpenEnv Agent Benchmark</p>
            <p className="text-xs font-semibold text-white">/reset → /step → Grader (0.0–1.0)</p>
          </div>
          <span className="rounded-lg bg-white/10 text-white px-2.5 py-1 text-[11px] font-mono shrink-0">
            25 Tickets
          </span>
        </div>
      );

    case 'khojmitra':
      return (
        <div
          className="rounded-xl bg-[#0D0D13] border border-white/12 p-3.5 flex items-center justify-between gap-3 shadow-lg"
          style={{ transform: 'translateZ(20px)' }}
        >
          <div className="space-y-1">
            <p className="text-[10px] font-mono uppercase text-[#F59E0B]">Verified Recovery</p>
            <p className="text-xs font-semibold text-white">AI Item Matching &amp; Secure Handover</p>
          </div>
          <span className="rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[#FCD34D] px-2.5 py-1 text-[11px] font-mono shrink-0">
            Concept
          </span>
        </div>
      );

    case 'crudapp':
      return (
        <div
          className="rounded-xl bg-[#0D0D13] border border-white/12 p-3.5 space-y-2.5 shadow-lg"
          style={{ transform: 'translateZ(20px)' }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[10px] font-mono uppercase text-[#34D399]">Modular CRUD API</p>
              <p className="text-xs font-semibold text-white">Create · Read · Update · Delete</p>
            </div>
            <span className="rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 text-[#6EE7B7] px-2.5 py-1 text-[11px] font-mono shrink-0">
              React 19 + TS
            </span>
          </div>

          {interactive && (
            <div className="space-y-1.5 pt-1 border-t border-white/8">
              <div className="flex flex-wrap gap-1.5">
                {CRUD_OPS.map((op, idx) => (
                  <button
                    key={op.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCrudOp(idx);
                    }}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono transition-colors ${
                      crudOp === idx
                        ? 'bg-[#10B981] text-[#07080D] font-semibold'
                        : 'bg-white/6 text-white/65 hover:text-white'
                    }`}
                  >
                    {op.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] font-mono text-[#6EE7B7]">{CRUD_OPS[crudOp].detail}</p>
            </div>
          )}
        </div>
      );
  }
}

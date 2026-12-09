import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Cpu, Network } from 'lucide-react';
import { AI_GRAPH_NODES, AINode } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

interface Edge {
  from: AINode;
  to: AINode;
  id: string;
}

interface AIShowcaseSectionProps {
  theme?: 'dark' | 'paper';
}

export function AIShowcaseSection({ theme = 'dark' }: AIShowcaseSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('nlp');
  const shouldReduceMotion = useReducedMotion();
  const isPaper = theme === 'paper';

  const activeNode = useMemo(
    () => AI_GRAPH_NODES.find((n) => n.id === selectedId) ?? AI_GRAPH_NODES[0],
    [selectedId]
  );

  const edges = useMemo<Edge[]>(() => {
    const list: Edge[] = [];
    const seen = new Set<string>();
    for (const node of AI_GRAPH_NODES) {
      for (const targetId of node.connections) {
        const target = AI_GRAPH_NODES.find((n) => n.id === targetId);
        if (!target) continue;
        const pairKey = [node.id, target.id].sort().join('--');
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        list.push({ from: node, to: target, id: pairKey });
      }
    }
    return list;
  }, []);

  const isEdgeHighlighted = (edge: Edge) =>
    edge.from.id === activeNode.id || edge.to.id === activeNode.id;

  return (
    <section
      id="ai-showcase"
      className={`relative py-20 sm:py-24 overflow-hidden ${
        isPaper
          ? 'bg-transparent text-[#111318]'
          : 'bg-[#08080A] text-white border-t border-white/8'
      }`}
    >
      {!isPaper && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#E51924]/12 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
          />
        </>
      )}

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal className="max-w-3xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#E51924] font-semibold">
            <Network className="w-3.5 h-3.5" />
            <span>02 · Intelligence Architecture</span>
          </div>
          <h2
            className={`mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] ${
              isPaper ? 'text-[#111318]' : 'text-white'
            }`}
          >
            How Models, Retrieval, and Agents Converge.
          </h2>
          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed ${
              isPaper ? 'text-[#111318]/72' : 'text-white/70'
            }`}
          >
            Select any node in the architecture graph to inspect the underlying methods and real-world
            implementations.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <SectionReveal className="lg:col-span-7">
            <div
              className={`relative rounded-3xl border p-4 sm:p-6 h-[380px] sm:h-[440px] overflow-hidden transition-colors ${
                isPaper
                  ? 'border-[#111318]/15 bg-white/92 backdrop-blur-md shadow-[0_20px_45px_-18px_rgba(17,19,24,0.14)]'
                  : 'border-white/10 bg-[#101014]/90 backdrop-blur-xl shadow-2xl'
              }`}
            >
              <div
                className={`flex items-center justify-between text-xs font-mono mb-2 ${
                  isPaper ? 'text-[#111318]/60' : 'text-white/55'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E51924] animate-pulse" />
                  LIVE CAPABILITY TOPOLOGY
                </span>
                <span>Click node to inspect</span>
              </div>

              <div className="relative w-full h-[calc(100%-28px)]">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={`edge-crimson-${theme}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#E51924" />
                      <stop offset="100%" stopColor={isPaper ? '#111318' : '#FFFFFF'} />
                    </linearGradient>
                  </defs>

                  {edges.map((edge) => {
                    const highlighted = isEdgeHighlighted(edge);
                    return (
                      <g key={edge.id}>
                        <line
                          x1={edge.from.x}
                          y1={edge.from.y}
                          x2={edge.to.x}
                          y2={edge.to.y}
                          stroke={
                            highlighted
                              ? `url(#edge-crimson-${theme})`
                              : isPaper
                              ? 'rgba(17,19,24,0.16)'
                              : 'rgba(255,255,255,0.14)'
                          }
                          strokeWidth={highlighted ? 0.65 : 0.3}
                          strokeDasharray={highlighted ? 'none' : '1.2 1.2'}
                        />
                        {highlighted && !shouldReduceMotion && (
                          <motion.circle
                            r="0.95"
                            fill="#E51924"
                            initial={{ cx: edge.from.x, cy: edge.from.y }}
                            animate={{ cx: [edge.from.x, edge.to.x], cy: [edge.from.y, edge.to.y] }}
                            transition={{
                              duration: 2.1,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {AI_GRAPH_NODES.map((node) => {
                  const isSelected = node.id === activeNode.id;
                  const isConnected = activeNode.connections.includes(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className={`group absolute rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E51924] ${
                        isSelected
                          ? 'bg-[#E51924] text-white shadow-[0_0_24px_rgba(229,25,36,0.45)] scale-105 z-20 border border-[#E51924]'
                          : isPaper
                          ? isConnected
                            ? 'bg-[#111318] text-white border border-[#E51924]/60 z-10 hover:scale-105'
                            : 'bg-[#F3F3EF] text-[#111318] border border-[#111318]/18 hover:border-[#E51924] hover:bg-white'
                          : isConnected
                          ? 'bg-[#1A1A22] text-white border border-[#EF232E]/50 z-10 hover:scale-105'
                          : 'bg-[#14141A] text-white/75 border border-white/15 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <span
                          className={`h-2 w-2 rounded-full shrink-0 ${
                            isSelected ? 'bg-white' : 'bg-[#E51924]'
                          }`}
                        />
                        <span className="text-[11px] sm:text-xs font-display font-semibold">
                          {node.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.12} className="lg:col-span-5">
            <motion.div
              key={activeNode.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className={`h-full rounded-3xl border p-6 sm:p-8 flex flex-col justify-between ${
                isPaper
                  ? 'border-[#111318]/15 bg-white/95 text-[#111318] shadow-[0_20px_45px_-18px_rgba(17,19,24,0.14)]'
                  : 'border-white/10 bg-[#121217]/95 backdrop-blur-xl text-white shadow-2xl'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#E51924] font-semibold">
                      <Cpu className="w-3.5 h-3.5" />
                      Selected Node
                    </span>
                    <h3
                      className={`mt-2 font-display text-2xl sm:text-3xl font-bold ${
                        isPaper ? 'text-[#111318]' : 'text-white'
                      }`}
                    >
                      {activeNode.label}
                    </h3>
                  </div>
                  <span className="h-3.5 w-3.5 rounded-full mt-2 shrink-0 bg-[#E51924] shadow-[0_0_16px_rgba(229,25,36,0.65)]" />
                </div>

                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isPaper ? 'text-[#111318]/78' : 'text-white/75'
                  }`}
                >
                  {activeNode.summary}
                </p>

                <div>
                  <p
                    className={`text-xs font-mono uppercase tracking-wider mb-2.5 ${
                      isPaper ? 'text-[#111318]/50' : 'text-white/45'
                    }`}
                  >
                    Core Techniques &amp; Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.techniques.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${
                          isPaper
                            ? 'bg-[#F3F3EF] border-[#111318]/15 text-[#111318]'
                            : 'bg-white/[0.06] border-white/12 text-white/90'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p
                    className={`text-xs font-mono uppercase tracking-wider mb-2.5 ${
                      isPaper ? 'text-[#111318]/50' : 'text-white/45'
                    }`}
                  >
                    Verified Implementations
                  </p>
                  <ul className="space-y-2">
                    {activeNode.appliedIn.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2 text-sm ${
                          isPaper ? 'text-[#111318]/90' : 'text-white/85'
                        }`}
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#E51924] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className={`pt-6 mt-6 border-t ${
                  isPaper ? 'border-black/10' : 'border-white/10'
                }`}
              >
                <p
                  className={`text-[11px] font-mono mb-2 ${
                    isPaper ? 'text-[#111318]/50' : 'text-white/45'
                  }`}
                >
                  Quick Switch
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {AI_GRAPH_NODES.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setSelectedId(n.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                        n.id === activeNode.id
                          ? 'bg-[#E51924] text-white'
                          : isPaper
                          ? 'bg-[#F3F3EF] text-[#111318]/70 hover:bg-[#111318] hover:text-white'
                          : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {n.shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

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

export function AIShowcaseSection() {
  const [selectedId, setSelectedId] = useState<string>('agentic');
  const shouldReduceMotion = useReducedMotion();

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
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#0B1020] via-[#0F1528] to-[#111318] text-white overflow-hidden"
    >
      {/* Ambient violet & electric blue lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#8B5CF6]/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 w-[460px] h-[460px] rounded-full bg-[#3B82F6]/16 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionReveal className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#67E8F9] font-medium">
            <Network className="w-3.5 h-3.5" />
            <span>02 · Intelligence Architecture</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1]">
            How Models, Retrieval, and Agents Converge.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">
            Explore the connected capabilities powering my systems. Select any node in the graph to inspect the
            underlying methods and real-world implementations.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Neural Graph */}
          <SectionReveal className="lg:col-span-7">
            <div className="relative rounded-3xl border border-white/10 bg-[#0B1020]/75 backdrop-blur-xl p-4 sm:p-6 shadow-2xl h-[380px] sm:h-[440px] overflow-hidden">
              {/* Top status bar */}
              <div className="flex items-center justify-between text-xs font-mono text-white/55 mb-2">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#67E8F9] animate-pulse" />
                  LIVE CAPABILITY TOPOLOGY
                </span>
                <span>Click node to inspect</span>
              </div>

              {/* SVG Edges & Nodes */}
              <div className="relative w-full h-[calc(100%-28px)]">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="edge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#67E8F9" />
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
                          stroke={highlighted ? 'url(#edge-grad)' : 'rgba(255,255,255,0.14)'}
                          strokeWidth={highlighted ? 0.65 : 0.3}
                          strokeDasharray={highlighted ? 'none' : '1.2 1.2'}
                        />
                        {highlighted && !shouldReduceMotion && (
                          <motion.circle
                            r="0.95"
                            fill="#67E8F9"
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

                {/* Interactive HTML Node Buttons */}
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
                      className={`group absolute rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#67E8F9] ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white shadow-[0_0_28px_rgba(139,92,246,0.55)] scale-105 z-20 border border-white/30'
                          : isConnected
                          ? 'bg-[#161E35]/95 text-white border border-[#67E8F9]/45 z-10 hover:scale-105'
                          : 'bg-[#13192B]/90 text-white/75 border border-white/15 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: isSelected ? '#FFFFFF' : node.color }}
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

          {/* Active Node Inspector Card */}
          <SectionReveal delay={0.12} className="lg:col-span-5">
            <motion.div
              key={activeNode.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="h-full rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#67E8F9]">
                      <Cpu className="w-3.5 h-3.5" />
                      Selected Node
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                      {activeNode.label}
                    </h3>
                  </div>
                  <span
                    className="h-3.5 w-3.5 rounded-full mt-2 shrink-0 shadow-lg"
                    style={{
                      backgroundColor: activeNode.color,
                      boxShadow: `0 0 18px ${activeNode.color}`,
                    }}
                  />
                </div>

                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  {activeNode.summary}
                </p>

                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2.5">
                    Core Techniques &amp; Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.techniques.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/8 border border-white/12 px-3 py-1 text-xs font-medium text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2.5">
                    Verified Implementations
                  </p>
                  <ul className="space-y-2">
                    {activeNode.appliedIn.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-white/85">
                        <ArrowRight className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick Node Selector Pills */}
              <div className="pt-6 mt-6 border-t border-white/10">
                <p className="text-[11px] font-mono text-white/45 mb-2">Quick Switch</p>
                <div className="flex flex-wrap gap-1.5">
                  {AI_GRAPH_NODES.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setSelectedId(n.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                        n.id === activeNode.id
                          ? 'bg-[#8B5CF6] text-white'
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

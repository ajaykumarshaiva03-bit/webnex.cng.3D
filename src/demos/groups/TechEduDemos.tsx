import { BookOpen, Check, Cpu, Globe, LineChart, Server, Shield, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { DemoProject } from '../../types/portfolio';

interface DemoProps {
  demo: DemoProject;
  onRequestSimilar: (demoName: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 10. TECHNOVA — Technology Company Website                                  */
/* -------------------------------------------------------------------------- */
const ARCH_NODES = [
  { id: 'edge', name: 'Edge Gateway', latency: '11 ms', desc: 'Routes requests across regional POPs with automatic TLS termination.' },
  { id: 'compute', name: 'Serverless Workers', latency: '19 ms', desc: 'Zero-cold-start compute nodes scaling automatically with traffic bursts.' },
  { id: 'vault', name: 'Encrypted Store', latency: '6 ms', desc: 'Multi-region replicated state with per-tenant access isolation.' },
];

export function TechnovaDemo({ demo, onRequestSimilar }: DemoProps) {
  const [selectedNode, setSelectedNode] = useState(ARCH_NODES[0]);
  const [annualBilling, setAnnualBilling] = useState(true);

  return (
    <div
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      className="min-h-screen bg-[#0B1020] text-[#F8FAFC]"
    >
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xl font-bold tracking-tight">
            <Cpu className="h-5 w-5 text-[#38BDF8]" />
            <span>TECHNOVA</span>
          </span>
          <span className="font-mono text-xs text-slate-400">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Cloud Edge Infrastructure
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-6xl">
              Deploy low-latency systems without operational drag.
            </h1>
            <p className="mt-4 font-sans text-sm leading-relaxed text-slate-300">
              Click any architecture node on the right to inspect telemetry behavior, or switch
              between monthly and annual cloud plans.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setAnnualBilling((b) => !b)}
                className="min-h-[44px] rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-bold text-[#0B1020] cursor-pointer"
              >
                Billing: {annualBilling ? 'Annual (Save 20%)' : 'Monthly'}
              </button>
              <button
                type="button"
                onClick={() => onRequestSimilar(demo.name)}
                className="min-h-[44px] rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Build Tech Site
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#121931] p-6 lg:col-span-6">
            <p className="font-mono text-xs text-slate-400">INTERACTIVE ARCHITECTURE MAP</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {ARCH_NODES.map((node) => {
                const active = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    className={`rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#38BDF8] bg-[#38BDF8]/15'
                        : 'border-white/10 bg-[#0B1020]'
                    }`}
                  >
                    <Server className="h-4 w-4 text-[#38BDF8]" />
                    <p className="mt-2 text-xs font-bold">{node.name}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#38BDF8]">{node.latency}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#0B1020] p-5">
              <div className="flex items-center justify-between">
                <span className="text-base font-bold">{selectedNode.name}</span>
                <span className="font-mono text-xs text-[#38BDF8]">
                  Response: {selectedNode.latency}
                </span>
              </div>
              <p className="mt-2 font-sans text-xs leading-relaxed text-slate-300">
                {selectedNode.desc}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#0B1020] p-4">
                <p className="text-xs text-slate-400">Growth Cloud</p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
                  ₹{annualBilling ? '3,999' : '4,999'}/mo
                </p>
              </div>
              <div className="rounded-2xl border border-[#38BDF8]/40 bg-[#0B1020] p-4">
                <p className="text-xs text-[#38BDF8]">Scale Cluster</p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
                  ₹{annualBilling ? '11,999' : '14,999'}/mo
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. EDUCORE — Education Platform                                           */
/* -------------------------------------------------------------------------- */
const TRACKS = [
  {
    id: 'design',
    name: 'Product UI Design',
    weeks: 8,
    modules: ['Visual Hierarchy & Grids', 'Figma Component Systems', 'Interactive Prototyping'],
    quizQ: 'Which spacing rule improves visual hierarchy most?',
    options: ['Generous outer padding', 'Random font sizes', 'Dense borders everywhere'],
    correct: 0,
  },
  {
    id: 'code',
    name: 'Modern React Engineering',
    weeks: 10,
    modules: ['TypeScript Foundations', 'State & Custom Hooks', 'Responsive Web Performance'],
    quizQ: 'Why use TypeScript with React?',
    options: ['Catches prop bugs early', 'Slows down builds', 'Replaces CSS completely'],
    correct: 0,
  },
];

export function EduCoreDemo({ demo, onRequestSimilar }: DemoProps) {
  const [track, setTrack] = useState(TRACKS[0]);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  return (
    <div
      style={{ fontFamily: "'Outfit', sans-serif" }}
      className="min-h-screen bg-[#F4F7FF] text-[#1E1B4B]"
    >
      <header className="border-b border-[#1E1B4B]/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="inline-flex items-center gap-2 text-2xl font-bold">
            <BookOpen className="h-5 w-5 text-[#4F46E5]" />
            <span>EduCore</span>
          </span>
          <span className="text-xs text-[#5B597A]">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Guided Cohort Learning
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              Learn practical digital skills with structured weekly milestones.
            </h1>

            <div className="mt-7 flex gap-2">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTrack(t);
                    setQuizAnswer(null);
                  }}
                  className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
                    track.id === t.id
                      ? 'bg-[#4F46E5] text-white'
                      : 'border border-[#1E1B4B]/15 bg-white'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-3">
              {track.modules.map((m, idx) => (
                <div
                  key={m}
                  className="flex items-center justify-between rounded-2xl border border-[#1E1B4B]/10 bg-white p-4"
                >
                  <span className="text-sm font-bold">
                    Module 0{idx + 1}: {m}
                  </span>
                  <span className="text-xs font-semibold text-[#4F46E5]">Included</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#1E1B4B]/12 bg-white p-7 shadow-sm lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
              Interactive Lesson Check · {track.weeks} Weeks
            </p>
            <h2 className="mt-2 text-2xl font-bold">{track.quizQ}</h2>

            <div className="mt-5 space-y-2.5">
              {track.options.map((opt, idx) => {
                const picked = quizAnswer === idx;
                const isRight = idx === track.correct;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setQuizAnswer(idx)}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm font-semibold cursor-pointer ${
                      picked
                        ? isRight
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-rose-500 bg-rose-50 text-rose-900'
                        : 'border-[#1E1B4B]/15 hover:bg-[#F4F7FF]'
                    }`}
                  >
                    <span>{opt}</span>
                    {picked && isRight && <Check className="h-4 w-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>

            {quizAnswer !== null && (
              <p className="mt-4 text-xs font-semibold text-[#4F46E5]">
                {quizAnswer === track.correct
                  ? 'Correct! Instant lesson feedback makes student platforms engaging.'
                  : 'Try the first option to see the right-answer check.'}
              </p>
            )}

            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="mt-6 min-h-[46px] w-full rounded-xl bg-[#1E1B4B] py-3 text-sm font-semibold text-white hover:bg-[#4F46E5] cursor-pointer"
            >
              Build an Education Website Like This
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. DIGITAL EDGE — Digital Marketing Website                               */
/* -------------------------------------------------------------------------- */
export function DigitalEdgeDemo({ demo, onRequestSimilar }: DemoProps) {
  const [seo, setSeo] = useState(true);
  const [ads, setAds] = useState(true);
  const [social, setSocial] = useState(false);

  const activeChannels = [seo && 'Local Search SEO', ads && 'Targeted Ads', social && 'Reels & Social'].filter(Boolean);

  return (
    <div
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      className="min-h-screen bg-[#121216] text-[#FAFAFA]"
    >
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xl font-bold">
            <TrendingUp className="h-5 w-5 text-[#C5FF4A]" />
            <span>DIGITAL EDGE</span>
          </span>
          <span className="text-xs text-zinc-400">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C5FF4A]">
              Performance &amp; Brand Growth
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-6xl">
              Turn local attention into steady customer inquiries.
            </h1>
            <p className="mt-4 font-sans text-sm leading-relaxed text-zinc-400">
              Toggle marketing channels in the interactive planner to preview how we combine search,
              ads, and landing pages into one clear funnel.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onRequestSimilar(demo.name)}
                className="min-h-[46px] rounded-xl bg-[#C5FF4A] px-6 py-3 text-sm font-bold text-[#121216] cursor-pointer"
              >
                Build Marketing Site Like This
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1C1C22] p-7 lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5FF4A]">
              <LineChart className="h-4 w-4" />
              <span>Interactive Channel Mixer</span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: 'Local SEO', state: seo, toggle: () => setSeo((v) => !v), icon: Globe },
                { label: 'Paid Search', state: ads, toggle: () => setAds((v) => !v), icon: Shield },
                { label: 'Social Content', state: social, toggle: () => setSocial((v) => !v), icon: TrendingUp },
              ].map((ch) => {
                const Icon = ch.icon;
                return (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={ch.toggle}
                    className={`rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                      ch.state
                        ? 'border-[#C5FF4A] bg-[#C5FF4A]/15 text-white'
                        : 'border-white/10 bg-[#121216] text-zinc-400'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#C5FF4A]" />
                    <p className="mt-2 text-xs font-bold">{ch.label}</p>
                    <p className="mt-1 text-[11px]">{ch.state ? 'Active' : 'Off'}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#121216] p-5">
              <p className="text-xs text-zinc-400">Selected Funnel Blueprint</p>
              <p className="mt-1 text-base font-bold text-white">
                {activeChannels.length > 0
                  ? activeChannels.join(' + ')
                  : 'Select at least one channel above'}
              </p>
              <p className="mt-2 font-sans text-xs text-zinc-400">
                All traffic directs to a high-speed conversion landing page with clear WhatsApp
                booking.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

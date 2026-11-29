import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { DEMO_CATEGORIES, DEMO_PROJECTS, getDemoCategoryGroup } from '../data/demos';
import { DemoProject } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';

interface ProjectUniverseSectionProps {
  onOpenDemo: (slug: string) => void;
  onRequestSimilar: (demoName: string) => void;
}

export function ProjectUniverseSection({
  onOpenDemo,
  onRequestSimilar,
}: ProjectUniverseSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeDemo, setActiveDemo] = useState<DemoProject>(DEMO_PROJECTS[0]);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const filteredDemos = useMemo(() => {
    if (selectedCategory === 'All') return DEMO_PROJECTS;
    return DEMO_PROJECTS.filter((d) => getDemoCategoryGroup(d.slug) === selectedCategory);
  }, [selectedCategory]);

  const currentSpotlight = useMemo(() => {
    const found = filteredDemos.find((d) => d.id === activeDemo.id);
    return found || filteredDemos[0] || DEMO_PROJECTS[0];
  }, [filteredDemos, activeDemo.id]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const list =
      cat === 'All'
        ? DEMO_PROJECTS
        : DEMO_PROJECTS.filter((d) => getDemoCategoryGroup(d.slug) === cat);
    if (list.length > 0 && !list.some((d) => d.id === activeDemo.id)) {
      setActiveDemo(list[0]);
    }
  };

  const inspectProject = (demo: DemoProject) => {
    setActiveDemo(demo);
    spotlightRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <section id="work" className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              Interactive Website Demos · 15 Original Concepts
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172554] sm:text-5xl">
              Explore 15 live website concepts by industry.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              Every project below is a complete, interactive demo concept designed by WEBNEX.CNG.
              Select any card to preview its highlights or open its full live page.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-[#64748B]">
            Showing {filteredDemos.length} of {DEMO_PROJECTS.length} demos
          </span>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter demo websites by industry"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {DEMO_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-[#E2E8F0] bg-[#F5F7FA] text-[#334155] hover:border-[#2563EB]/45 hover:text-[#172554]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Selected Project Spotlight Preview Panel */}
        <div ref={spotlightRef} className="mt-8">
          <motion.div
            key={currentSpotlight.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F5F7FA] shadow-sm"
          >
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Visual Browser Frame Preview */}
              <div
                style={{ backgroundColor: currentSpotlight.palette.bg }}
                className="flex flex-col justify-between border-b border-[#E2E8F0] p-6 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    style={{ color: currentSpotlight.palette.muted }}
                    className="text-[11px] font-bold tracking-[0.12em]"
                  >
                    {currentSpotlight.conceptBadge}
                  </span>
                  <span
                    style={{
                      color: currentSpotlight.palette.text,
                      borderColor: `${currentSpotlight.palette.text}25`,
                    }}
                    className="rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                  >
                    /demos/{currentSpotlight.slug}
                  </span>
                </div>

                <div className="my-6">
                  {currentSpotlight.imageUrl ? (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/10 shadow-xs">
                      <img
                        src={currentSpotlight.imageUrl}
                        alt={`${currentSpotlight.name} preview`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        backgroundColor: currentSpotlight.palette.surface,
                        color: currentSpotlight.palette.text,
                      }}
                      className="flex aspect-[16/10] flex-col justify-between rounded-2xl border border-black/10 p-6 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          style={{ fontFamily: currentSpotlight.typography.display }}
                          className="text-lg font-bold"
                        >
                          {currentSpotlight.name}
                        </span>
                        <span
                          style={{ backgroundColor: currentSpotlight.palette.accent }}
                          className="h-3.5 w-3.5 rounded-full"
                        />
                      </div>
                      <div>
                        <p
                          style={{ fontFamily: currentSpotlight.typography.display }}
                          className="text-2xl font-bold sm:text-3xl"
                        >
                          {currentSpotlight.previewTagline}
                        </p>
                        <p
                          style={{ color: currentSpotlight.palette.muted }}
                          className="mt-2 text-xs font-medium"
                        >
                          {currentSpotlight.interactiveFeatures.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div
                  style={{ color: currentSpotlight.palette.muted }}
                  className="flex flex-wrap items-center gap-3 text-xs"
                >
                  <span>Display: {currentSpotlight.typography.display}</span>
                  <span aria-hidden="true">·</span>
                  <span>Body: {currentSpotlight.typography.body}</span>
                </div>
              </div>

              {/* Project Details & Actions */}
              <div className="flex flex-col justify-between bg-white p-6 lg:col-span-6 lg:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#64748B]">
                    <span className="text-[#2563EB]">
                      Concept {String(currentSpotlight.id).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentSpotlight.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentSpotlight.conceptBadge}</span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172554]">
                    {currentSpotlight.name}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#334155]">
                    {currentSpotlight.shortDescription}
                  </p>

                  <div className="mt-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Design Highlights
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {currentSpotlight.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#334155]"
                        >
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B]">
                    Interactive features inside live route:{' '}
                    <span className="font-semibold text-[#172554]">
                      {currentSpotlight.interactiveFeatures.join(' · ')}
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    type="button"
                    onClick={() => onOpenDemo(currentSpotlight.slug)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <span>View Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </MagneticButton>

                  <MagneticButton
                    type="button"
                    onClick={() => onRequestSimilar(currentSpotlight.name)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] px-5 py-3 text-sm font-semibold text-[#172554] transition-colors hover:bg-[#DBEAFE]"
                  >
                    <span>Get a Website Like This</span>
                    <ArrowUpRight className="h-4 w-4 text-[#2563EB]" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean 2D 15-Demo Browser Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDemos.map((demo, idx) => {
            const isSelected = demo.id === currentSpotlight.id;
            return (
              <motion.div
                key={demo.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                whileHover={{ y: -4 }}
                onClick={() => inspectProject(demo)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    inspectProject(demo);
                  }
                }}
                className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#2563EB] bg-[#DBEAFE]/25 shadow-sm'
                    : 'border-[#E2E8F0] bg-[#F5F7FA] hover:border-[#2563EB]/45 hover:bg-white hover:shadow-sm'
                }`}
              >
                <div>
                  {/* 2D Browser Frame Card Preview */}
                  <div
                    style={{ backgroundColor: demo.palette.bg }}
                    className="relative overflow-hidden rounded-xl border border-[#E2E8F0] p-3.5"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                        <span className="h-2 w-2 rounded-full bg-[#94A3B8]" />
                        <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                      </div>
                      <span
                        style={{ color: demo.palette.muted }}
                        className="font-mono text-[10px]"
                      >
                        /demos/{demo.slug}
                      </span>
                    </div>

                    {demo.imageUrl ? (
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg">
                        <img
                          src={demo.imageUrl}
                          alt={`${demo.name} website preview`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div
                        style={{
                          backgroundColor: demo.palette.surface,
                          color: demo.palette.text,
                        }}
                        className="flex aspect-[16/10] flex-col justify-between rounded-lg border border-black/10 p-3.5"
                      >
                        <span
                          style={{ color: demo.palette.accent }}
                          className="text-[11px] font-bold uppercase tracking-wider"
                        >
                          {demo.category}
                        </span>
                        <div>
                          <p
                            style={{ fontFamily: demo.typography.display }}
                            className="text-xl font-bold leading-tight"
                          >
                            {demo.name}
                          </p>
                          <p
                            style={{ color: demo.palette.muted }}
                            className="mt-1 line-clamp-1 text-xs"
                          >
                            {demo.previewTagline}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#172554]">
                      {String(demo.id).padStart(2, '0')}. {demo.name}
                    </h3>
                    <span className="text-xs font-medium text-[#64748B]">
                      {demo.category}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#334155]">
                    {demo.shortDescription}
                  </p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                    {demo.conceptBadge}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDemo(demo.slug);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                  >
                    <span>View Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      inspectProject(demo);
                    }}
                    className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#DBEAFE] text-[#172554]'
                        : 'text-[#334155] hover:bg-white hover:text-[#2563EB]'
                    }`}
                  >
                    {isSelected ? 'Previewing Above' : 'Preview Details'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

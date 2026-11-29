import { Atom, Braces, Code2, Layers, Palette, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILLS_LIST, TechnicalSkillItem } from '../data/studioData';

function renderSkillIcon(id: TechnicalSkillItem['id']) {
  switch (id) {
    case 'html':
      return <Code2 className="h-5 w-5" />;
    case 'css':
      return <Palette className="h-5 w-5" />;
    case 'javascript':
      return <Braces className="h-5 w-5" />;
    case 'react':
      return <Atom className="h-5 w-5" />;
  }
}

export function SkillsSection() {
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);

  return (
    <section id="skills" className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              Technical Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172554] sm:text-5xl">
              Core technologies I use to build modern websites.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#64748B]">
            Select any technology card below to see how it shapes fast, responsive digital
            experiences.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS_LIST.map((skill, idx) => {
            const isActive = idx === activeSkillIndex;
            return (
              <motion.button
                key={skill.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveSkillIndex(idx)}
                className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#2563EB] bg-[#DBEAFE]/55 shadow-sm'
                    : 'border-[#E2E8F0] bg-[#F5F7FA] hover:border-[#2563EB]/45 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'border border-[#E2E8F0] bg-white text-[#2563EB]'
                    }`}
                  >
                    {renderSkillIcon(skill.id)}
                  </span>
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? 'text-[#2563EB]' : 'text-[#64748B]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {skill.tag}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#172554]">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                    {skill.detail}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Focused Skill Highlight Banner */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
              <Layers className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#172554]">
                {SKILLS_LIST[activeSkillIndex].name} — {SKILLS_LIST[activeSkillIndex].tag}
              </p>
              <p className="text-xs text-[#64748B]">
                {SKILLS_LIST[activeSkillIndex].detail}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Responsive across mobile, tablet &amp; desktop</span>
          </span>
        </div>
      </div>
    </section>
  );
}

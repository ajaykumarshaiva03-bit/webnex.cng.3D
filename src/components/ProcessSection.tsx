import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROCESS_STEPS } from '../data/studioData';

export function ProcessSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeStepIndex];

  return (
    <section id="process" className="border-t border-[#E2E8F0] bg-[#F5F7FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            My Working Process · Step by Step
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172554] sm:text-5xl">
            From your first idea to launch day in 5 clear steps.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            No confusing jargon or surprises. Click any stage below to see how we move from a quick
            chat to your finished website.
          </p>
        </motion.div>

        {/* Clean 2D 5-Step Progress Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <motion.button
                key={item.step}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                onClick={() => setActiveStepIndex(idx)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#2563EB] bg-[#DBEAFE]/60 shadow-sm'
                    : 'border-[#E2E8F0] bg-white hover:border-[#2563EB]/45'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-8 w-10 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#F5F7FA] text-[#172554]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold text-[#64748B]">
                    Step {idx + 1}
                  </span>
                </div>
                <div className="mt-5">
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#172554]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                    {item.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Stage Detail Card */}
        <motion.div
          key={currentStep.step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-xl bg-[#DBEAFE] px-3 py-1 font-mono text-xs font-bold text-[#172554]">
                  {currentStep.step} — {currentStep.title}
                </span>
                <span className="text-xs font-semibold text-[#64748B]">
                  {currentStep.subtitle}
                </span>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#334155]">
                {currentStep.description}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] p-5 lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <CheckCircle2 className="h-4 w-4" />
                <span>What You Get</span>
              </div>
              <p className="mt-2 font-display text-base font-bold text-[#172554]">
                {currentStep.outcome}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

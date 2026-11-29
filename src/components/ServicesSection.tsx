import { Check, Layers, MonitorSmartphone, MousePointerClick, RefreshCw, ShoppingBag, Sparkles, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SERVICES } from '../data/studioData';
import { ServiceItem } from '../types/portfolio';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForContact }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem>(SERVICES[0]);
  const [cartPreviewCount, setCartPreviewCount] = useState(1);
  const [redesignSlider, setRedesignSlider] = useState(65);
  const [wireframeMode, setWireframeMode] = useState(false);

  const renderIcon = (demoType: ServiceItem['demoType']) => {
    switch (demoType) {
      case 'business':
        return <MonitorSmartphone className="h-5 w-5" />;
      case 'ecommerce':
        return <ShoppingBag className="h-5 w-5" />;
      case 'portfolio':
        return <Sparkles className="h-5 w-5" />;
      case 'landing':
        return <MousePointerClick className="h-5 w-5" />;
      case 'redesign':
        return <RefreshCw className="h-5 w-5" />;
      case 'uiux':
        return <Layers className="h-5 w-5" />;
      case 'maintenance':
        return <Wrench className="h-5 w-5" />;
    }
  };

  return (
    <section id="services" className="border-t border-[#E2E8F0] bg-[#F5F7FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            Creative Services · Clear &amp; Business-Ready
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172554] sm:text-5xl">
            Websites explained in simple words, built to bring you customers.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Select any service below to see a real interactive example of how it helps your
            business online.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: 7 Interactive Service Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveService(service)}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#2563EB] bg-[#DBEAFE]/55 shadow-sm'
                      : 'border-[#E2E8F0] bg-white hover:border-[#2563EB]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? 'text-[#2563EB]' : 'text-[#64748B]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                          isSelected
                            ? 'border-[#2563EB]/25 bg-[#2563EB] text-white'
                            : 'border-[#E2E8F0] bg-[#F5F7FA] text-[#172554]'
                        }`}
                      >
                        {renderIcon(service.demoType)}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#172554]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                      {service.plainSummary}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-[11px] font-medium text-[#64748B]">
                    Best for: {service.bestFor}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Interactive 2D Visual Example Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-[#2563EB]">
                <span>Interactive Visual Example</span>
                <span className="font-mono">{activeService.number}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-[#172554]">
                {activeService.title}
              </h3>

              {/* Interactive Mini Browser Preview tailored per service */}
              <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] p-4">
                <div className="mb-3 flex items-center gap-1.5 border-b border-[#E2E8F0] pb-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#94A3B8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                  <span className="ml-2 font-mono text-[11px] text-[#64748B]">
                    live-preview.example
                  </span>
                </div>

                {activeService.demoType === 'ecommerce' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white p-3">
                      <div>
                        <p className="text-xs font-bold text-[#172554]">Handcrafted Product</p>
                        <p className="text-[11px] text-[#64748B]">₹1,499 · In stock</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCartPreviewCount((c) => c + 1)}
                        className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer hover:bg-[#1D4ED8]"
                      >
                        + Add to Bag
                      </button>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs">
                      <span className="font-medium text-[#334155]">Shopping Bag</span>
                      <span className="font-mono font-bold tabular-nums text-[#172554]">
                        {cartPreviewCount} items · ₹{(cartPreviewCount * 1499).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                )}

                {activeService.demoType === 'redesign' && (
                  <div className="space-y-3">
                    <div className="relative h-28 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0] p-3">
                      <p className="font-mono text-[10px] text-[#64748B]">
                        BEFORE: Cluttered old layout, tiny text
                      </p>
                      <div
                        style={{ width: `${redesignSlider}%` }}
                        className="absolute inset-y-0 left-0 overflow-hidden bg-[#172554] p-3 text-white"
                      >
                        <p className="whitespace-nowrap font-display text-xs font-bold text-[#DBEAFE]">
                          AFTER: Clean, modern &amp; mobile-ready
                        </p>
                        <p className="mt-1 whitespace-nowrap text-[11px] text-white/85">
                          Clear headline · Fast WhatsApp CTA
                        </p>
                      </div>
                    </div>
                    <label className="block text-[11px] font-medium text-[#64748B]">
                      Slide to compare Before &amp; After ({redesignSlider}%)
                      <input
                        type="range"
                        min={15}
                        max={100}
                        value={redesignSlider}
                        onChange={(e) => setRedesignSlider(Number(e.target.value))}
                        className="mt-1 w-full accent-[#2563EB]"
                      />
                    </label>
                  </div>
                )}

                {activeService.demoType === 'uiux' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#172554]">
                        {wireframeMode ? 'Step 1: Wireframe Plan' : 'Step 2: Final Visual UI'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setWireframeMode((w) => !w)}
                        className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE] cursor-pointer"
                      >
                        Toggle View
                      </button>
                    </div>
                    <div
                      className={`rounded-xl p-3.5 transition-colors ${
                        wireframeMode
                          ? 'border-2 border-dashed border-[#94A3B8] bg-white'
                          : 'border border-[#DBEAFE] bg-[#DBEAFE]/65'
                      }`}
                    >
                      <div className="h-3 w-28 rounded bg-[#172554]" />
                      <div className="mt-2 h-2 w-44 rounded bg-[#64748B]/40" />
                      <div className="mt-3 flex gap-2">
                        <span className="rounded-lg bg-[#2563EB] px-3 py-1 text-[11px] font-semibold text-white">
                          Book Call
                        </span>
                        <span className="rounded-lg bg-white px-3 py-1 text-[11px] font-semibold text-[#172554]">
                          See Menu
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeService.demoType !== 'ecommerce' &&
                  activeService.demoType !== 'redesign' &&
                  activeService.demoType !== 'uiux' && (
                    <div className="space-y-2.5">
                      <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
                        <p className="font-display text-sm font-bold text-[#172554]">
                          Clear Customer Journey
                        </p>
                        <p className="mt-1 text-xs text-[#334155]">
                          Visitors immediately understand what you offer, view real examples, and
                          tap to message you.
                        </p>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
                        <div className="rounded-lg bg-[#DBEAFE] p-2 text-[#172554]">
                          Fast Load
                        </div>
                        <div className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#172554]">
                          Mobile Ready
                        </div>
                        <div className="rounded-lg bg-[#DBEAFE] p-2 text-[#172554]">
                          Direct Leads
                        </div>
                      </div>
                    </div>
                  )}
              </div>

              <ul className="mt-5 space-y-2">
                {activeService.deliverables.map((del) => (
                  <li
                    key={del}
                    className="flex items-center gap-2 text-sm font-medium text-[#334155]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectServiceForContact(activeService.title)}
                className="mt-6 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
              >
                Ask About {activeService.title}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

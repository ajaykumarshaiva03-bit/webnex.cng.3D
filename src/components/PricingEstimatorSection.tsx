import { Calculator, Check, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ESTIMATOR_CONFIG, PRICING_TIERS } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface PricingEstimatorSectionProps {
  onSelectPlanForContact: (planLabel: string, budgetLabel: string) => void;
}

export function PricingEstimatorSection({
  onSelectPlanForContact,
}: PricingEstimatorSectionProps) {
  const [websiteTypeId, setWebsiteTypeId] = useState(ESTIMATOR_CONFIG.websiteTypes[1].id);
  const [pageCount, setPageCount] = useState(5);
  const [designLevelId, setDesignLevelId] = useState(ESTIMATOR_CONFIG.designLevels[1].id);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['whatsapp', 'seo']);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimateBreakdown = useMemo(() => {
    const typeObj =
      ESTIMATOR_CONFIG.websiteTypes.find((t) => t.id === websiteTypeId) ||
      ESTIMATOR_CONFIG.websiteTypes[0];
    const designObj =
      ESTIMATOR_CONFIG.designLevels.find((d) => d.id === designLevelId) ||
      ESTIMATOR_CONFIG.designLevels[0];

    const extraPages = Math.max(0, pageCount - ESTIMATOR_CONFIG.includedPages);
    const pagesCost = extraPages * ESTIMATOR_CONFIG.pagePricePerExtraPage;
    const featuresCost = selectedFeatures.reduce((sum, fid) => {
      const f = ESTIMATOR_CONFIG.features.find((item) => item.id === fid);
      return sum + (f ? f.price : 0);
    }, 0);

    const total = typeObj.basePrice + pagesCost + designObj.multiplierPrice + featuresCost;
    return {
      typeObj,
      designObj,
      pagesCost,
      featuresCost,
      total,
    };
  }, [websiteTypeId, pageCount, designLevelId, selectedFeatures]);

  return (
    <section id="pricing" className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            Transparent Pricing &amp; Estimator
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172554] sm:text-5xl">
            Honest Indian Rupee packages &amp; instant cost estimate.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Clear starting packages for local businesses, plus an interactive estimator to explore
            what your custom website could cost.
          </p>
        </div>

        {/* 3 Clear Packages */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl border p-7 transition-shadow ${
                tier.featured
                  ? 'border-[#2563EB] bg-[#F5F7FA] shadow-[0_18px_40px_rgba(37,99,235,0.08)]'
                  : 'border-[#E2E8F0] bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-[#172554]">
                    {tier.name}
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                      tier.featured
                        ? 'bg-[#DBEAFE] text-[#172554]'
                        : 'border border-[#E2E8F0] bg-[#F5F7FA] text-[#64748B]'
                    }`}
                  >
                    {tier.deliveryNote}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold tabular-nums tracking-tight text-[#172554]">
                    {tier.formattedPrice}
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">starting</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {tier.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-5">
                  {tier.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 text-sm text-[#334155]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlanForContact(tier.name, tier.formattedPrice)}
                className={`mt-8 flex min-h-[46px] w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                  tier.featured
                    ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                    : 'border border-[#E2E8F0] bg-[#F5F7FA] text-[#172554] hover:bg-[#DBEAFE]'
                }`}
              >
                Choose {tier.name}
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Project Cost Estimator */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F5F7FA] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Calculator className="h-4 w-4" />
                <span>Interactive Project Cost Estimator</span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#172554]">
                Configure your custom website estimate
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
              <Info className="h-4 w-4 text-[#2563EB]" />
              <span>Estimate only — not a final quotation</span>
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Configurator Controls */}
            <div className="space-y-7 lg:col-span-8">
              {/* 1. Website Type */}
              <div>
                <p className="text-sm font-bold text-[#172554]">1. Select Website Type</p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ESTIMATOR_CONFIG.websiteTypes.map((wt) => {
                    const active = wt.id === websiteTypeId;
                    return (
                      <button
                        key={wt.id}
                        type="button"
                        onClick={() => setWebsiteTypeId(wt.id)}
                        className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#2563EB] bg-[#DBEAFE] text-[#172554]'
                            : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#2563EB]/45'
                        }`}
                      >
                        <span>{wt.label}</span>
                        <span className="font-mono text-xs tabular-nums text-[#2563EB]">
                          ₹{wt.basePrice.toLocaleString('en-IN')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Number of Pages */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="estimator-pages"
                    className="text-sm font-bold text-[#172554]"
                  >
                    2. Number of Pages
                  </label>
                  <span className="font-mono text-sm font-bold tabular-nums text-[#2563EB]">
                    {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
                  </span>
                </div>
                <input
                  id="estimator-pages"
                  type="range"
                  min={1}
                  max={12}
                  value={pageCount}
                  onChange={(e) => setPageCount(Number(e.target.value))}
                  className="mt-3 w-full accent-[#2563EB]"
                />
                <div className="mt-1 flex justify-between text-xs text-[#64748B]">
                  <span>1 page</span>
                  <span>Up to 3 included in base · +₹1,000 per extra page</span>
                  <span>12 pages</span>
                </div>
              </div>

              {/* 3. Design Requirements */}
              <div>
                <p className="text-sm font-bold text-[#172554]">3. Design Requirements</p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {ESTIMATOR_CONFIG.designLevels.map((dl) => {
                    const active = dl.id === designLevelId;
                    return (
                      <button
                        key={dl.id}
                        type="button"
                        onClick={() => setDesignLevelId(dl.id)}
                        className={`flex min-h-[54px] flex-col justify-center rounded-xl border px-4 py-2.5 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#2563EB] bg-[#DBEAFE] text-[#172554]'
                            : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#2563EB]/45'
                        }`}
                      >
                        <span className="text-xs font-bold">{dl.label}</span>
                        <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#64748B]">
                          {dl.multiplierPrice === 0
                            ? 'Included'
                            : `+₹${dl.multiplierPrice.toLocaleString('en-IN')}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Additional Features */}
              <div>
                <p className="text-sm font-bold text-[#172554]">4. Additional Features</p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ESTIMATOR_CONFIG.features.map((feat) => {
                    const checked = selectedFeatures.includes(feat.id);
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => toggleFeature(feat.id)}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#2563EB] bg-[#DBEAFE]/70 text-[#172554]'
                            : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#2563EB]/45'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`inline-flex h-4 w-4 items-center justify-center rounded border ${
                              checked
                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                : 'border-[#CBD5E1] bg-white'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" />}
                          </span>
                          <span>{feat.label}</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#2563EB]">
                          {feat.price === 0
                            ? 'Included'
                            : `+₹${feat.price.toLocaleString('en-IN')}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Estimate Summary Box */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs lg:col-span-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Estimated Project Investment
                </p>
                <p className="mt-3 font-display text-4xl font-bold tabular-nums text-[#172554]">
                  ₹{estimateBreakdown.total.toLocaleString('en-IN')}
                </p>
                <p className="mt-1 text-xs font-medium text-[#64748B]">
                  Estimated range based on selected options. Not a final quotation.
                </p>

                <dl className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#64748B]">{estimateBreakdown.typeObj.label}</dt>
                    <dd className="font-mono font-semibold tabular-nums text-[#172554]">
                      ₹{estimateBreakdown.typeObj.basePrice.toLocaleString('en-IN')}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#64748B]">Pages ({pageCount})</dt>
                    <dd className="font-mono font-semibold tabular-nums text-[#172554]">
                      {estimateBreakdown.pagesCost === 0
                        ? 'Included'
                        : `+₹${estimateBreakdown.pagesCost.toLocaleString('en-IN')}`}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#64748B]">{estimateBreakdown.designObj.label}</dt>
                    <dd className="font-mono font-semibold tabular-nums text-[#172554]">
                      {estimateBreakdown.designObj.multiplierPrice === 0
                        ? 'Included'
                        : `+₹${estimateBreakdown.designObj.multiplierPrice.toLocaleString('en-IN')}`}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#64748B]">
                      Selected features ({selectedFeatures.length})
                    </dt>
                    <dd className="font-mono font-semibold tabular-nums text-[#172554]">
                      {estimateBreakdown.featuresCost === 0
                        ? 'Included'
                        : `+₹${estimateBreakdown.featuresCost.toLocaleString('en-IN')}`}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-3">
                <MagneticButton
                  type="button"
                  onClick={() =>
                    onSelectPlanForContact(
                      `${estimateBreakdown.typeObj.label} (${pageCount} pages, ${estimateBreakdown.designObj.label})`,
                      `Around ₹${estimateBreakdown.total.toLocaleString('en-IN')}`
                    )
                  }
                  className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Use This Estimate in Inquiry
                </MagneticButton>
                <p className="text-center text-[11px] leading-relaxed text-[#64748B]">
                  Final quote depends on exact content, integrations &amp; timeline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

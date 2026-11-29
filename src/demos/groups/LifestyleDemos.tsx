import { Building2, Calculator, Check, Flower2, Home, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DemoProject } from '../../types/portfolio';

interface DemoProps {
  demo: DemoProject;
  onRequestSimilar: (demoName: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 7. LUXE ESTATES — Real Estate Website                                      */
/* -------------------------------------------------------------------------- */
const PROPERTIES = [
  { id: 'p1', name: 'Bayview Cantilever Villa', type: 'Villa', area: '5,400 sq.ft', priceLakhs: 480 },
  { id: 'p2', name: 'Skyline Terrace Penthouse', type: 'Penthouse', area: '4,100 sq.ft', priceLakhs: 390 },
  { id: 'p3', name: 'Cove Pavilion Residence', type: 'Waterfront', area: '6,200 sq.ft', priceLakhs: 560 },
];

export function LuxeEstatesDemo({ demo, onRequestSimilar }: DemoProps) {
  const [filter, setFilter] = useState('All');
  const [selectedProp, setSelectedProp] = useState(PROPERTIES[0]);
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [tourBooked, setTourBooked] = useState(false);

  const visibleProps =
    filter === 'All' ? PROPERTIES : PROPERTIES.filter((p) => p.type === filter);

  const estimatedMonthlyEmi = useMemo(() => {
    const loanAmount = selectedProp.priceLakhs * 100000 * (1 - downPaymentPct / 100);
    const monthlyRate = 0.085 / 12;
    const months = 20 * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    return Math.round((loanAmount * monthlyRate * factor) / (factor - 1));
  }, [selectedProp, downPaymentPct]);

  return (
    <div
      style={{ fontFamily: "'Manrope', sans-serif" }}
      className="min-h-screen bg-[#F7F7F4] text-[#0F172A]"
    >
      <header className="border-b border-[#0F172A]/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-2xl font-bold tracking-wide"
          >
            LUXE ESTATES
          </span>
          <span className="text-xs text-[#64748B]">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="relative overflow-hidden rounded-3xl border border-[#0F172A]/10">
          <img
            src={demo.imageUrl}
            alt="Luxe Estates cantilevered coastal villa"
            referrerPolicy="no-referrer"
            className="h-[340px] w-full object-cover sm:h-[430px]"
          />
          <div className="bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/45 to-transparent p-6 text-white sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7DD3FC]">
              Private Architectural Residences
            </p>
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="mt-2 text-3xl font-semibold sm:text-5xl"
            >
              Light, glass, and coastal horizon.
            </h1>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-3xl font-bold"
              >
                Featured Residences
              </h2>
              <div className="flex gap-2">
                {['All', 'Villa', 'Penthouse', 'Waterfront'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilter(t)}
                    className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      filter === t
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-[#0F172A]/15 bg-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {visibleProps.map((prop) => {
                const active = prop.id === selectedProp.id;
                return (
                  <button
                    key={prop.id}
                    type="button"
                    onClick={() => {
                      setSelectedProp(prop);
                      setTourBooked(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left cursor-pointer transition-colors ${
                      active
                        ? 'border-[#0284C7] bg-white shadow-sm'
                        : 'border-[#0F172A]/10 bg-white/75'
                    }`}
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7]">
                        <Building2 className="h-3.5 w-3.5" /> {prop.type}
                      </span>
                      <p className="mt-1 text-lg font-bold">{prop.name}</p>
                      <p className="text-xs text-[#64748B]">{prop.area}</p>
                    </div>
                    <span className="font-mono text-lg font-bold tabular-nums">
                      ₹{(prop.priceLakhs / 100).toFixed(2)} Cr
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive EMI & Private Tour Box */}
          <div className="rounded-3xl border border-[#0F172A]/12 bg-white p-7 shadow-sm lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              <Calculator className="h-4 w-4" />
              <span>Interactive Mortgage Estimator</span>
            </div>
            <h3 className="mt-2 text-xl font-bold">{selectedProp.name}</h3>

            <div className="mt-5">
              <div className="flex justify-between text-xs font-semibold">
                <span>Down Payment</span>
                <span className="font-mono">{downPaymentPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="mt-2 w-full accent-[#0284C7]"
              />
            </div>

            <div className="mt-5 rounded-2xl bg-[#F7F7F4] p-4">
              <p className="text-xs text-[#64748B]">Estimated Monthly EMI (20 yrs @ 8.5%)</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F172A]">
                ₹{estimatedMonthlyEmi.toLocaleString('en-IN')}/mo
              </p>
            </div>

            <button
              type="button"
              onClick={() => setTourBooked(true)}
              className="mt-5 min-h-[46px] w-full rounded-xl bg-[#0F172A] py-3 text-sm font-semibold text-white hover:bg-[#0284C7] cursor-pointer"
            >
              {tourBooked ? 'Private Viewing Request Noted!' : 'Schedule Private Site Visit'}
            </button>
            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="mt-2.5 min-h-[40px] w-full rounded-xl border border-[#0F172A]/15 py-2 text-xs font-semibold cursor-pointer"
            >
              Build Real Estate Site Like This
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. GLOW BEAUTY — Beauty Salon Website                                      */
/* -------------------------------------------------------------------------- */
const TREATMENTS: Record<string, { name: string; mins: number; price: number }[]> = {
  Skin: [
    { name: 'Botanical Hydra-Glow Facial', mins: 60, price: 2400 },
    { name: 'Vitamin C Brightening Peel', mins: 45, price: 1950 },
  ],
  Hair: [
    { name: 'Silk Protein Spa & Cut', mins: 75, price: 2200 },
    { name: 'Gloss Botanical Toning', mins: 90, price: 3400 },
  ],
  Bridal: [
    { name: 'Pre-Bridal Radiance Ritual', mins: 120, price: 5800 },
    { name: 'Signature Soft-Glam Trial', mins: 90, price: 4200 },
  ],
};

export function GlowBeautyDemo({ demo, onRequestSimilar }: DemoProps) {
  const [cat, setCat] = useState<'Skin' | 'Hair' | 'Bridal'>('Skin');
  const [selectedSlot, setSelectedSlot] = useState('11:30 AM');
  const [selectedService, setSelectedService] = useState(TREATMENTS.Skin[0].name);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-[#FFF7FA] text-[#3B1D2A]"
    >
      <header className="border-b border-[#3B1D2A]/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span
            style={{ fontFamily: "'Fraunces', serif" }}
            className="inline-flex items-center gap-2 text-2xl font-semibold"
          >
            <Flower2 className="h-5 w-5 text-[#E11D48]" />
            <span>Glow Beauty</span>
          </span>
          <span className="text-xs text-[#7E5768]">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">
              Botanical Skin &amp; Hair Sanctuary
            </p>
            <h1
              style={{ fontFamily: "'Fraunces', serif" }}
              className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl"
            >
              Calm rituals crafted for luminous skin and effortless hair.
            </h1>

            <div className="mt-8 flex gap-2">
              {(['Skin', 'Hair', 'Bridal'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setCat(tab);
                    setSelectedService(TREATMENTS[tab][0].name);
                    setConfirmed(false);
                  }}
                  className={`min-h-[40px] rounded-xl px-5 py-2 text-xs font-bold cursor-pointer ${
                    cat === tab
                      ? 'bg-[#E11D48] text-white'
                      : 'border border-[#3B1D2A]/15 bg-white text-[#3B1D2A]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {TREATMENTS[cat].map((tr) => {
                const active = selectedService === tr.name;
                return (
                  <button
                    key={tr.name}
                    type="button"
                    onClick={() => {
                      setSelectedService(tr.name);
                      setConfirmed(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left cursor-pointer ${
                      active
                        ? 'border-[#E11D48] bg-white shadow-sm'
                        : 'border-[#3B1D2A]/10 bg-white/75'
                    }`}
                  >
                    <div>
                      <p className="text-base font-bold">{tr.name}</p>
                      <p className="mt-0.5 text-xs text-[#7E5768]">{tr.mins} Minutes</p>
                    </div>
                    <span className="font-mono text-base font-bold tabular-nums text-[#E11D48]">
                      ₹{tr.price.toLocaleString('en-IN')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-[#3B1D2A]/12 bg-white p-7 shadow-sm lg:col-span-5">
            <h2 style={{ fontFamily: "'Fraunces', serif" }} className="text-2xl font-semibold">
              Book Studio Slot
            </h2>
            <p className="mt-1 text-xs text-[#7E5768]">
              Treatment: <strong>{selectedService}</strong>
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7E5768]">
                Available Today
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {['10:00 AM', '11:30 AM', '02:30 PM', '05:00 PM'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSelectedSlot(slot);
                      setConfirmed(false);
                    }}
                    className={`min-h-[42px] rounded-xl border text-xs font-semibold cursor-pointer ${
                      selectedSlot === slot
                        ? 'border-[#E11D48] bg-[#FFE0ED] text-[#3B1D2A]'
                        : 'border-[#3B1D2A]/15'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="mt-6 min-h-[46px] w-full rounded-xl bg-[#3B1D2A] py-3 text-sm font-semibold text-white hover:bg-[#E11D48] cursor-pointer"
            >
              {confirmed
                ? `Slot Reserved · ${selectedSlot}`
                : `Reserve ${selectedSlot} Slot`}
            </button>

            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="mt-3 min-h-[40px] w-full rounded-xl border border-[#3B1D2A]/15 py-2 text-xs font-semibold cursor-pointer"
            >
              Get a Salon Website Like This
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. ELITE INTERIORS — Interior Design Website                               */
/* -------------------------------------------------------------------------- */
const MATERIAL_PALETTES = [
  { name: 'Honed Travertine & Bouclé', stone: '#E5DEC9', wood: '#B89B72', fabric: '#FAF7F0' },
  { name: 'Smoked Walnut & Terrazzo', stone: '#D6D3CD', wood: '#5C4332', fabric: '#E7E2D8' },
  { name: 'Sage Limewash & White Oak', stone: '#CBD2C6', wood: '#C8AE88', fabric: '#F4F3EE' },
];

export function EliteInteriorsDemo({ demo, onRequestSimilar }: DemoProps) {
  const [palette, setPalette] = useState(MATERIAL_PALETTES[0]);
  const [roomType, setRoomType] = useState('Living Room');
  const [briefSaved, setBriefSaved] = useState(false);

  return (
    <div
      style={{ fontFamily: "'Manrope', sans-serif" }}
      className="min-h-screen bg-[#F5F2EB] text-[#292524]"
    >
      <header className="border-b border-[#292524]/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-2xl font-bold tracking-wider"
          >
            ELITE INTERIORS
          </span>
          <span className="text-xs text-[#78716C]">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#A16207]">
              <Home className="h-3.5 w-3.5" /> Architectural Spatial Studio
            </p>
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="mt-3 text-4xl font-semibold leading-tight sm:text-6xl"
            >
              Warm timber, honed stone &amp; serene proportions.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#78716C]">
              Explore tactile finish pairings and prepare a room consultation brief in seconds.
            </p>

            {/* Interactive Material Board */}
            <div className="mt-8 rounded-3xl border border-[#292524]/10 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                Interactive Material Palette
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {MATERIAL_PALETTES.map((mp) => (
                  <button
                    key={mp.name}
                    type="button"
                    onClick={() => setPalette(mp)}
                    className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                      palette.name === mp.name
                        ? 'border-[#292524] bg-[#292524] text-white'
                        : 'border-[#292524]/15'
                    }`}
                  >
                    {mp.name}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: 'Stone', color: palette.stone },
                  { label: 'Timber', color: palette.wood },
                  { label: 'Textile', color: palette.fabric },
                ].map((sw) => (
                  <div key={sw.label} className="rounded-xl border border-black/10 p-2">
                    <div style={{ backgroundColor: sw.color }} className="h-14 rounded-lg" />
                    <p className="mt-1.5 text-[11px] font-semibold">{sw.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-[#292524]/10">
              <img
                src={demo.imageUrl}
                alt="Elite Interiors sunlit travertine living room"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#292524]/10 bg-white p-5">
              <div>
                <p className="text-xs font-bold text-[#78716C]">Select Room Focus</p>
                <div className="mt-2 flex gap-2">
                  {['Living Room', 'Bedroom', 'Full Home'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        setRoomType(r);
                        setBriefSaved(false);
                      }}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        roomType === r ? 'border-[#A16207] bg-[#F5F2EB]' : 'border-black/10'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setBriefSaved(true)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#292524] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  {briefSaved ? <Check className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                  <span>{briefSaved ? `${roomType} Brief Ready` : 'Save Brief'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRequestSimilar(demo.name)}
                  className="min-h-[40px] rounded-xl border border-[#292524]/20 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Build Interior Site
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

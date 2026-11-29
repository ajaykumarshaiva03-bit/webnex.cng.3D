import { Check, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { DemoProject } from '../../types/portfolio';

interface DemoProps {
  demo: DemoProject;
  onRequestSimilar: (demoName: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. NOVA FASHION — Fashion E-Commerce                                       */
/* -------------------------------------------------------------------------- */
const NOVA_ITEMS = [
  { id: 'n1', name: 'Draped Linen Trench', category: 'Outerwear', price: 6890, tone: '#D6CEC2' },
  { id: 'n2', name: 'Pleated Column Trouser', category: 'Tailoring', price: 4290, tone: '#2B2A28' },
  { id: 'n3', name: 'Raw Silk Atelier Shirt', category: 'Shirts', price: 3790, tone: '#E8DFD1' },
  { id: 'n4', name: 'Sculpted Wool Overcoat', category: 'Outerwear', price: 8990, tone: '#58524A' },
];

export function NovaFashionDemo({ demo, onRequestSimilar }: DemoProps) {
  const [filter, setFilter] = useState('All');
  const [selectedSize, setSelectedSize] = useState<'XS' | 'S' | 'M' | 'L'>('M');
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<{ id: string; name: string; size: string; price: number; qty: number }[]>([
    { id: 'n1', name: 'Draped Linen Trench', size: 'M', price: 6890, qty: 1 },
  ]);

  const visibleItems =
    filter === 'All' ? NOVA_ITEMS : NOVA_ITEMS.filter((item) => item.category === filter);

  const addToBag = (item: (typeof NOVA_ITEMS)[number]) => {
    setBag((prev) => {
      const existing = prev.find((b) => b.id === item.id && b.size === selectedSize);
      if (existing) {
        return prev.map((b) =>
          b.id === item.id && b.size === selectedSize ? { ...b, qty: b.qty + 1 } : b
        );
      }
      return [...prev, { id: item.id, name: item.name, size: selectedSize, price: item.price, qty: 1 }];
    });
    setBagOpen(true);
  };

  const total = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-[#FAF8F5] text-[#141413]"
    >
      {/* Editorial Store Header */}
      <header className="border-b border-[#141413]/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <span
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-2xl font-bold tracking-tight"
          >
            NOVA FASHION
          </span>
          <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-widest text-[#6E6B65] md:flex">
            {['All', 'Outerwear', 'Tailoring', 'Shirts'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`cursor-pointer transition-colors ${
                  filter === c ? 'text-[#141413] underline underline-offset-4' : 'hover:text-[#141413]'
                }`}
              >
                {c}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#141413] px-4 py-2 text-xs font-semibold uppercase tracking-wider cursor-pointer hover:bg-[#141413] hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Bag ({bag.reduce((s, i) => s + i.qty, 0)})</span>
          </button>
        </div>
      </header>

      {/* Split Editorial Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-6 py-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7B56]">
              Autumn / Winter Atelier · {demo.conceptBadge}
            </p>
            <h1
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-6xl"
            >
              Quiet silhouettes in unbleached linen.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#6E6B65]">
              Structured tailoring designed for warm climates and effortless layering. Choose your
              garment size below and test the live shopping bag.
            </p>

            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6E6B65]">
                Select Default Size
              </p>
              <div className="mt-2.5 flex gap-2">
                {(['XS', 'S', 'M', 'L'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`h-11 w-12 border text-xs font-bold transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'border-[#141413] bg-[#141413] text-white'
                        : 'border-[#141413]/20 bg-white text-[#141413] hover:border-[#141413]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 border-t border-[#141413]/10 pt-6">
            <button
              type="button"
              onClick={() => addToBag(NOVA_ITEMS[0])}
              className="min-h-[46px] bg-[#141413] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#9A7B56] cursor-pointer"
            >
              Add Featured Coat · ₹6,890
            </button>
            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="min-h-[46px] border border-[#141413]/25 px-6 py-3 text-xs font-bold uppercase tracking-widest hover:border-[#141413] cursor-pointer"
            >
              Build Store Like This
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[3/4] max-h-[560px] w-full overflow-hidden border border-[#141413]/10 bg-[#ECE8E0]">
            <img
              src={demo.imageUrl}
              alt="Nova Fashion minimalist linen coat lookbook"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Collection Grid */}
      <section className="mx-auto max-w-6xl border-t border-[#141413]/10 px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-3xl font-semibold"
          >
            Curated Pieces
          </h2>
          <div className="flex gap-2 md:hidden">
            {['All', 'Outerwear', 'Tailoring', 'Shirts'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                  filter === c ? 'bg-[#141413] text-white border-[#141413]' : 'border-[#141413]/20'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between border border-[#141413]/10 bg-white p-4"
            >
              <div>
                <div
                  style={{ backgroundColor: item.tone }}
                  className="flex aspect-[4/5] items-end p-4"
                >
                  <span className="bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#141413]">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-3.5 text-sm font-bold">{item.name}</h3>
                <p className="mt-1 font-mono text-xs tabular-nums text-[#6E6B65]">
                  ₹{item.price.toLocaleString('en-IN')} · Size {selectedSize}
                </p>
              </div>
              <button
                type="button"
                onClick={() => addToBag(item)}
                className="mt-4 min-h-[40px] w-full border border-[#141413] py-2 text-xs font-bold uppercase tracking-wider transition-colors hover:bg-[#141413] hover:text-white cursor-pointer"
              >
                Add to Bag
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Slide-out Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-xl font-bold"
                >
                  Your Atelier Bag
                </h3>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close bag"
                  className="p-2 hover:bg-black/5 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {bag.length === 0 ? (
                  <p className="text-sm text-[#6E6B65]">Your shopping bag is currently empty.</p>
                ) : (
                  bag.map((item, idx) => (
                    <div
                      key={`${item.id}-${item.size}-${idx}`}
                      className="flex items-center justify-between border-b border-black/8 pb-3"
                    >
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-[#6E6B65]">
                          Size {item.size} · ₹{item.price.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setBag((prev) =>
                              prev
                                .map((b, i) => (i === idx ? { ...b, qty: b.qty - 1 } : b))
                                .filter((b) => b.qty > 0)
                            )
                          }
                          className="border p-1.5 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono text-xs font-bold tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setBag((prev) =>
                              prev.map((b, i) => (i === idx ? { ...b, qty: b.qty + 1 } : b))
                            )
                          }
                          className="border p-1.5 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="border-t border-black/10 pt-4">
              <div className="flex justify-between text-sm font-bold">
                <span>Estimated Subtotal</span>
                <span className="font-mono tabular-nums">₹{total.toLocaleString('en-IN')}</span>
              </div>
              <p className="mt-1 text-[11px] text-[#6E6B65]">
                Demo checkout preview · Ready for Razorpay / Stripe integration.
              </p>
              <button
                type="button"
                onClick={() => onRequestSimilar(demo.name)}
                className="mt-4 min-h-[44px] w-full bg-[#141413] py-3 text-xs font-bold uppercase tracking-widest text-white cursor-pointer"
              >
                Want This E-Commerce Experience?
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. AUTO PRIME — Automotive Showroom                                        */
/* -------------------------------------------------------------------------- */
const PAINT_FINISHES = [
  { name: 'Crimson Velocity', hex: '#DC2626', accent: '#EF4444' },
  { name: 'Titanium Slate', hex: '#475569', accent: '#94A3B8' },
  { name: 'Obsidian Carbon', hex: '#1E293B', accent: '#38BDF8' },
  { name: 'Glacier Silver', hex: '#CBD5E1', accent: '#E2E8F0' },
];

export function AutoPrimeDemo({ demo, onRequestSimilar }: DemoProps) {
  const [paint, setPaint] = useState(PAINT_FINISHES[0]);
  const [trim, setTrim] = useState<'GT Touring' | 'Track RS'>('GT Touring');
  const [driveDate, setDriveDate] = useState('Saturday · 11:00 AM');
  const [booked, setBooked] = useState(false);

  return (
    <div
      style={{ fontFamily: "'Outfit', sans-serif" }}
      className="min-h-screen bg-[#111317] text-[#F1F5F9]"
    >
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="text-xl font-bold tracking-[0.18em]">AUTO PRIME</span>
          <span className="font-mono text-xs text-slate-400">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-[#EF4444]">
              2026 Electric Grand Tourer
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
              APEX GT — {trim}
            </h1>

            {/* Bespoke Interactive SVG Automotive Silhouette */}
            <div className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-b from-[#1B1F26] to-[#111317] p-8">
              <svg viewBox="0 0 640 240" className="w-full" aria-label="Interactive Apex GT preview">
                <defs>
                  <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={paint.hex} />
                    <stop offset="100%" stopColor="#0F172A" />
                  </linearGradient>
                </defs>
                {/* Ground shadow */}
                <ellipse cx="320" cy="204" rx="260" ry="16" fill="rgba(0,0,0,0.6)" />
                {/* Sculpted GT silhouette */}
                <path
                  d="M65,162 C72,130 120,118 175,112 L245,76 C295,62 385,62 442,84 L525,116 C562,124 585,142 582,166 L545,172 L95,172 Z"
                  fill="url(#bodyGrad)"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="2"
                />
                {/* Cabin glass */}
                <path
                  d="M210,110 L254,82 C296,70 368,71 416,88 L462,112 Z"
                  fill="#0B0F17"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.5"
                />
                {/* Headlight & Taillight */}
                <path d="M540,126 L574,132 L568,142 L536,136 Z" fill="#F8FAFC" />
                <path d="M72,134 L102,128 L100,140 L70,144 Z" fill={paint.accent} />
                {/* Wheels */}
                {[165, 468].map((cx) => (
                  <g key={cx}>
                    <circle cx={cx} cy="168" r="36" fill="#090B0E" stroke="#334155" strokeWidth="4" />
                    <circle
                      cx={cx}
                      cy="168"
                      r="20"
                      fill="none"
                      stroke={trim === 'Track RS' ? '#EF4444' : '#CBD5E1'}
                      strokeWidth="3"
                    />
                    <circle cx={cx} cy="168" r="7" fill="#94A3B8" />
                  </g>
                ))}
              </svg>

              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-5 font-mono">
                <div>
                  <p className="text-[11px] text-slate-400">0–100 KM/H</p>
                  <p className="mt-1 text-xl font-bold tabular-nums">
                    {trim === 'Track RS' ? '2.9s' : '3.6s'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">RANGE</p>
                  <p className="mt-1 text-xl font-bold tabular-nums">
                    {trim === 'Track RS' ? '540 km' : '610 km'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">EX-SHOWROOM</p>
                  <p className="mt-1 text-xl font-bold tabular-nums">
                    {trim === 'Track RS' ? '₹58.4L' : '₹49.9L'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#1B1F26] p-7 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  1. Exterior Finish — {paint.name}
                </p>
                <div className="mt-3 flex gap-3">
                  {PAINT_FINISHES.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setPaint(p)}
                      aria-label={p.name}
                      style={{ backgroundColor: p.hex }}
                      className={`h-11 w-11 rounded-full border-2 cursor-pointer ${
                        paint.name === p.name ? 'border-white scale-110' : 'border-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  2. Performance Trim
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {(['GT Touring', 'Track RS'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTrim(t)}
                      className={`min-h-[44px] rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                        trim === t
                          ? 'border-[#EF4444] bg-[#EF4444] text-white'
                          : 'border-white/15 bg-[#111317] text-slate-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  3. Preferred Test-Drive Slot
                </label>
                <select
                  value={driveDate}
                  onChange={(e) => {
                    setDriveDate(e.target.value);
                    setBooked(false);
                  }}
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#111317] px-4 py-3 text-sm text-white"
                >
                  <option>Saturday · 11:00 AM</option>
                  <option>Sunday · 04:00 PM</option>
                  <option>Wednesday · 05:30 PM</option>
                </select>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => setBooked(true)}
                className="min-h-[46px] w-full rounded-xl bg-[#EF4444] py-3 text-sm font-bold text-white hover:bg-red-500 cursor-pointer"
              >
                {booked ? `Test Drive Reserved (${driveDate})` : 'Reserve Demo Test Drive'}
              </button>
              <button
                type="button"
                onClick={() => onRequestSimilar(demo.name)}
                className="min-h-[42px] w-full rounded-xl border border-white/15 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5 cursor-pointer"
              >
                Build Automotive Site Like This
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. SWEET CRAVINGS — Bakery Website                                         */
/* -------------------------------------------------------------------------- */
const SPONGES = [
  { name: 'Madagascar Vanilla', price: 0 },
  { name: 'Belgian Dark Truffle', price: 250 },
  { name: 'Roasted Pistachio Rose', price: 350 },
];

export function SweetCravingsDemo({ demo, onRequestSimilar }: DemoProps) {
  const [cakeWeight, setCakeWeight] = useState<'500g' | '1kg' | '2kg'>('1kg');
  const [sponge, setSponge] = useState(SPONGES[0]);
  const [inscription, setInscription] = useState('Happy Celebration');
  const [boxCount, setBoxCount] = useState(0);

  const baseWeightPrice = cakeWeight === '500g' ? 850 : cakeWeight === '1kg' ? 1550 : 2900;
  const cakeTotal = baseWeightPrice + sponge.price;

  return (
    <div
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      className="min-h-screen bg-[#FFF8F6] text-[#4A252B]"
    >
      <header className="border-b border-[#4A252B]/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-2xl font-bold italic"
          >
            Sweet Cravings
          </span>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="hidden sm:inline text-[#8A6067]">{demo.conceptBadge}</span>
            <span className="rounded-xl bg-[#FFE0ED] px-3 py-1.5 text-[#4A252B]">
              Pastry Box: {boxCount}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DB2777]">
              Artisanal Patisserie &amp; Cake Studio
            </p>
            <h1
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="mt-3 text-4xl font-bold leading-tight sm:text-5xl"
            >
              Hand-laminated mornings &amp; custom celebration cakes.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#8A6067]">
              Baked fresh every morning with cultured butter, stone-milled flour, and seasonal
              berries. Customize your own cake order live below.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setBoxCount((c) => c + 1)}
                className="min-h-[44px] rounded-2xl bg-[#DB2777] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#BE185D] cursor-pointer"
              >
                + Add Croissant Box (₹480)
              </button>
              <button
                type="button"
                onClick={() => onRequestSimilar(demo.name)}
                className="min-h-[44px] rounded-2xl border border-[#4A252B]/20 bg-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Request Bakery Website
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-[#4A252B]/10 shadow-sm">
              <img
                src={demo.imageUrl}
                alt="Sweet Cravings croissants and celebration cake"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Custom Cake Configurator */}
        <section className="mt-14 rounded-3xl border border-[#4A252B]/10 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#4A252B]/10 pb-5">
            <div>
              <h2
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-2xl font-bold"
              >
                Custom Celebration Cake Builder
              </h2>
              <p className="text-xs text-[#8A6067]">Pick weight, sponge flavour, and custom message</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#8A6067]">Estimated Cake Price</span>
              <p className="font-mono text-2xl font-bold tabular-nums text-[#DB2777]">
                ₹{cakeTotal.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A6067]">Weight</p>
              <div className="mt-2.5 flex gap-2">
                {(['500g', '1kg', '2kg'] as const).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setCakeWeight(w)}
                    className={`min-h-[40px] flex-1 rounded-xl border text-xs font-bold cursor-pointer ${
                      cakeWeight === w
                        ? 'border-[#DB2777] bg-[#FFE0ED] text-[#4A252B]'
                        : 'border-[#4A252B]/15'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A6067]">
                Sponge &amp; Cream
              </p>
              <div className="mt-2.5 space-y-2">
                {SPONGES.map((sp) => (
                  <button
                    key={sp.name}
                    type="button"
                    onClick={() => setSponge(sp)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                      sponge.name === sp.name
                        ? 'border-[#DB2777] bg-[#FFE0ED]'
                        : 'border-[#4A252B]/15'
                    }`}
                  >
                    <span>{sp.name}</span>
                    <span>{sp.price === 0 ? 'Base' : `+₹${sp.price}`}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#8A6067]">
                Cake Message Ribbon
              </label>
              <input
                type="text"
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                className="mt-2.5 w-full rounded-xl border border-[#4A252B]/15 bg-[#FFF8F6] px-4 py-2.5 text-sm"
              />
              <div className="mt-3 rounded-xl bg-[#FFF8F6] p-3 text-xs">
                <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-[#DB2777]" />
                Preview: <em>&ldquo;{inscription || 'Custom Note'}&rdquo;</em> ({cakeWeight},{' '}
                {sponge.name})
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#4A252B]/10 pt-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A6067]">
              <Check className="h-4 w-4 text-[#DB2777]" />
              Same-day local pickup available in demo
            </span>
            <button
              type="button"
              onClick={() => setBoxCount((c) => c + 1)}
              className="min-h-[42px] rounded-xl bg-[#4A252B] px-5 py-2 text-xs font-bold text-white cursor-pointer"
            >
              Add Custom Cake to Order
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

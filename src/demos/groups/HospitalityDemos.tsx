import { Calendar, Check, Coffee, Compass, MapPin, Users, Utensils } from 'lucide-react';
import { useState } from 'react';
import { DemoProject } from '../../types/portfolio';

interface DemoProps {
  demo: DemoProject;
  onRequestSimilar: (demoName: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 4. TASTE HUB — Restaurant Website                                          */
/* -------------------------------------------------------------------------- */
const MENU_COURSES: Record<string, { name: string; desc: string; price: number; tag: string }[]> = {
  Starters: [
    { name: 'Charred Paneer & Saffron Velouté', desc: 'Smoked cardamom oil, crispy lotus stem', price: 480, tag: 'Veg' },
    { name: 'Peppercorn Glazed Skewers', desc: 'Tamarind reduction, toasted sesame', price: 590, tag: 'Chef Special' },
  ],
  Mains: [
    { name: 'Pan-Seared Coastal Fillet', desc: 'Kaffir lime saffron emulsion, charred fennel', price: 1120, tag: 'Signature' },
    { name: 'Slow-Simmered Black Dal & Brioche', desc: '24-hour claypot lentil, cultured garlic butter', price: 740, tag: 'Veg' },
  ],
  Desserts: [
    { name: 'Jaggery & Cardamom Crème Brûlée', desc: 'Caramelized cane sugar crust, pistachio crumble', price: 420, tag: 'Veg' },
    { name: 'Warm Filter-Coffee Tart', desc: 'Dark chocolate ganache, sea salt', price: 460, tag: 'Veg' },
  ],
};

export function TasteHubDemo({ demo, onRequestSimilar }: DemoProps) {
  const [course, setCourse] = useState<'Starters' | 'Mains' | 'Desserts'>('Mains');
  const [guests, setGuests] = useState(2);
  const [timeSlot, setTimeSlot] = useState('08:00 PM');
  const [reserved, setReserved] = useState(false);

  return (
    <div
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      className="min-h-screen bg-[#161210] text-[#F7F1E8]"
    >
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span
            style={{ fontFamily: "'Fraunces', serif" }}
            className="text-2xl font-semibold tracking-tight text-[#F59E0B]"
          >
            TASTE HUB
          </span>
          <span className="text-xs text-[#B5A89B]">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
              Modern Hearth &amp; Tasting Room
            </p>
            <h1
              style={{ fontFamily: "'Fraunces', serif" }}
              className="mt-3 text-4xl font-semibold leading-tight sm:text-6xl"
            >
              Seasonal plates kissed by wood fire.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#B5A89B]">
              An intimate evening dining experience balancing regional spices with minimalist
              plating. Explore our interactive menu and reserve a table below.
            </p>

            {/* Interactive Table Reservation Widget */}
            <div className="mt-8 rounded-2xl border border-white/12 bg-[#211B17] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                <Utensils className="h-4 w-4" />
                <span>Reserve Your Table</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-[#B5A89B]">Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => {
                      setGuests(Number(e.target.value));
                      setReserved(false);
                    }}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-[#161210] px-3 py-2.5 text-sm"
                  >
                    {[2, 4, 6, 8].map((g) => (
                      <option key={g} value={g}>
                        {g} Guests
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] text-[#B5A89B]">Seating Time</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => {
                      setTimeSlot(e.target.value);
                      setReserved(false);
                    }}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-[#161210] px-3 py-2.5 text-sm"
                  >
                    <option>07:00 PM</option>
                    <option>08:00 PM</option>
                    <option>09:15 PM</option>
                  </select>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReserved(true)}
                className="mt-4 min-h-[44px] w-full rounded-xl bg-[#F59E0B] py-2.5 text-sm font-bold text-[#161210] hover:bg-amber-400 cursor-pointer"
              >
                {reserved
                  ? `Table Reserved for ${guests} at ${timeSlot}`
                  : 'Confirm Demo Reservation'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
              <img
                src={demo.imageUrl}
                alt="Taste Hub plated fine dining dish"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Interactive Course Menu */}
        <section className="mt-14 rounded-3xl border border-white/10 bg-[#211B17] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 style={{ fontFamily: "'Fraunces', serif" }} className="text-2xl font-semibold">
              Evening Tasting Menu
            </h2>
            <div className="flex gap-2">
              {(['Starters', 'Mains', 'Desserts'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCourse(tab)}
                  className={`min-h-[38px] rounded-xl px-4 py-1.5 text-xs font-bold cursor-pointer ${
                    course === tab
                      ? 'bg-[#F59E0B] text-[#161210]'
                      : 'border border-white/15 text-[#B5A89B]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {MENU_COURSES[course].map((dish) => (
              <div
                key={dish.name}
                className="flex items-start justify-between gap-4 rounded-2xl border border-white/8 bg-[#161210] p-5"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                    {dish.tag}
                  </span>
                  <h3 className="mt-1 text-base font-bold">{dish.name}</h3>
                  <p className="mt-1 text-xs text-[#B5A89B]">{dish.desc}</p>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[#F59E0B]">
                  ₹{dish.price}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="text-xs font-semibold text-[#F59E0B] underline underline-offset-4 cursor-pointer"
            >
              Get a Restaurant Website Like Taste Hub →
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. URBAN CAFE — Cafe Website                                               */
/* -------------------------------------------------------------------------- */
const BREWS = [
  { method: 'V60 Pour Over', origin: 'Chikmagalur Estate', notes: 'Jaggery, citrus peel, toasted hazelnut', price: 240 },
  { method: 'Velvet Flat White', origin: 'Coorg Single Origin', notes: 'Dark cocoa, caramel, roasted almond', price: 260 },
  { method: '18-Hour Cold Brew', origin: 'Attikan Estate', notes: 'Molasses, plum, crisp finish', price: 250 },
];

export function UrbanCafeDemo({ demo, onRequestSimilar }: DemoProps) {
  const [selectedBrew, setSelectedBrew] = useState(BREWS[0]);
  const [milk, setMilk] = useState<'Whole Dairy' | 'Oat Milk' | 'Almond'>('Whole Dairy');
  const [orderPlaced, setOrderPlaced] = useState(false);

  return (
    <div
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      className="min-h-screen bg-[#FBF6EE] text-[#2C1A12]"
    >
      <header className="border-b border-[#2C1A12]/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span style={{ fontFamily: "'Fraunces', serif" }} className="text-2xl font-bold">
            Urban Cafe
          </span>
          <span className="text-xs text-[#785A4B]">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B45309]">
              <Coffee className="h-4 w-4" />
              Small-Batch Indian Specialty Coffee
            </span>
            <h1
              style={{ fontFamily: "'Fraunces', serif" }}
              className="mt-3 text-4xl font-bold leading-tight sm:text-5xl"
            >
              Slow-roasted mornings &amp; warm neighbourhood tables.
            </h1>

            <div className="mt-8 space-y-3">
              {BREWS.map((b) => {
                const active = b.method === selectedBrew.method;
                return (
                  <button
                    key={b.method}
                    type="button"
                    onClick={() => {
                      setSelectedBrew(b);
                      setOrderPlaced(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left cursor-pointer transition-colors ${
                      active
                        ? 'border-[#2C1A12] bg-white shadow-sm'
                        : 'border-[#2C1A12]/10 bg-white/60 hover:bg-white'
                    }`}
                  >
                    <div>
                      <p className="text-base font-bold">{b.method}</p>
                      <p className="mt-0.5 text-xs text-[#785A4B]">
                        {b.origin} · Notes: {b.notes}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#B45309]">
                      ₹{b.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Cup Customizer */}
          <div className="rounded-3xl border border-[#2C1A12]/12 bg-white p-7 shadow-sm lg:col-span-5">
            <h2 style={{ fontFamily: "'Fraunces', serif" }} className="text-2xl font-bold">
              Customize Your Cup
            </h2>
            <p className="mt-1 text-xs text-[#785A4B]">
              Selected: <strong>{selectedBrew.method}</strong> ({selectedBrew.origin})
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#785A4B]">
                Choose Milk / Style
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {(['Whole Dairy', 'Oat Milk', 'Almond'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMilk(m);
                      setOrderPlaced(false);
                    }}
                    className={`min-h-[42px] rounded-xl border px-2 py-2 text-xs font-semibold cursor-pointer ${
                      milk === m
                        ? 'border-[#B45309] bg-[#FBF6EE] text-[#2C1A12]'
                        : 'border-[#2C1A12]/15'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#FBF6EE] p-4 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span>Drink</span>
                <span className="font-semibold">{selectedBrew.method}</span>
              </div>
              <div className="flex justify-between">
                <span>Milk Preference</span>
                <span className="font-semibold">{milk}</span>
              </div>
              <div className="flex justify-between border-t border-[#2C1A12]/10 pt-2 font-bold">
                <span>Pickup Total</span>
                <span className="font-mono tabular-nums">
                  ₹{selectedBrew.price + (milk === 'Whole Dairy' ? 0 : 40)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOrderPlaced(true)}
              className="mt-6 min-h-[46px] w-full rounded-xl bg-[#2C1A12] py-3 text-sm font-semibold text-white hover:bg-[#B45309] cursor-pointer"
            >
              {orderPlaced ? 'Pickup Ticket Ready at Counter!' : 'Place Demo Pickup Order'}
            </button>
            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="mt-3 min-h-[40px] w-full rounded-xl border border-[#2C1A12]/15 py-2 text-xs font-semibold cursor-pointer"
            >
              Get a Cafe Website Like This
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. TRAVELSCAPE — Travel Website                                            */
/* -------------------------------------------------------------------------- */
const EXPEDITIONS = [
  {
    id: 't1',
    title: 'Spiti High-Altitude Loop',
    mood: 'Mountains',
    days: 7,
    perPerson: 24500,
    stops: ['Shimla Pine Ridge', 'Kalpa Apple Orchards', 'Kaza Monastery'],
  },
  {
    id: 't2',
    title: 'Konkan & Gokarna Coast',
    mood: 'Coast',
    days: 5,
    perPerson: 16800,
    stops: ['Vengurla Cliffs', 'Kudle Cove Trail', 'Backwater Kayaks'],
  },
  {
    id: 't3',
    title: 'Udaipur & Jodhpur Heritage',
    mood: 'Heritage',
    days: 6,
    perPerson: 21000,
    stops: ['Lake Pichola Dusk', 'Stepwell Walk', 'Mehrangarh Ramparts'],
  },
];

export function TravelscapeDemo({ demo, onRequestSimilar }: DemoProps) {
  const [mood, setMood] = useState<string>('All');
  const [selectedTrip, setSelectedTrip] = useState(EXPEDITIONS[0]);
  const [travelers, setTravelers] = useState(2);

  const visibleTrips =
    mood === 'All' ? EXPEDITIONS : EXPEDITIONS.filter((t) => t.mood === mood);

  return (
    <div
      style={{ fontFamily: "'Outfit', sans-serif" }}
      className="min-h-screen bg-[#FFFBF2] text-[#134E4A]"
    >
      <header className="border-b border-[#134E4A]/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xl font-bold">
            <Compass className="h-5 w-5 text-[#EA580C]" />
            <span>TRAVELSCAPE</span>
          </span>
          <span className="text-xs text-[#5F7470]">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              Curated Slow Expeditions
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Explore thoughtfully paced journeys across India.
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Mountains', 'Coast', 'Heritage'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(m)}
                className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer ${
                  mood === m
                    ? 'border-[#134E4A] bg-[#134E4A] text-white'
                    : 'border-[#134E4A]/15 bg-white text-[#134E4A]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {visibleTrips.map((trip) => {
              const active = trip.id === selectedTrip.id;
              return (
                <button
                  key={trip.id}
                  type="button"
                  onClick={() => setSelectedTrip(trip)}
                  className={`w-full rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#EA580C] bg-white shadow-md'
                      : 'border-[#134E4A]/10 bg-white/75 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#EA580C]">
                    <span>{trip.mood}</span>
                    <span className="font-mono">{trip.days} Days</span>
                  </div>
                  <h2 className="mt-2 text-2xl font-bold">{trip.title}</h2>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#5F7470]">
                    <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>{trip.stops.join(' → ')}</span>
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Trip Estimator */}
          <div className="rounded-3xl border border-[#134E4A]/12 bg-white p-7 shadow-sm lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Trip Budget Preview
            </p>
            <h3 className="mt-2 text-2xl font-bold">{selectedTrip.title}</h3>
            <p className="mt-1 text-xs text-[#5F7470]">
              {selectedTrip.days} Days · Guided stays &amp; transfers
            </p>

            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4" /> Travelers
                </span>
                <span className="font-mono">{travelers} People</span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="mt-2 w-full accent-[#EA580C]"
              />
            </div>

            <div className="mt-6 space-y-2 rounded-2xl bg-[#FFFBF2] p-4 text-xs">
              {selectedTrip.stops.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>
                    Stage {i + 1}: {s}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-baseline justify-between border-t border-[#134E4A]/10 pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F7470]">
                <Calendar className="h-4 w-4" /> Estimated Total
              </span>
              <span className="font-mono text-2xl font-bold tabular-nums text-[#EA580C]">
                ₹{(selectedTrip.perPerson * travelers).toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="mt-6 min-h-[46px] w-full rounded-xl bg-[#134E4A] py-3 text-sm font-semibold text-white hover:bg-[#EA580C] cursor-pointer"
            >
              Build a Travel Website Like This
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

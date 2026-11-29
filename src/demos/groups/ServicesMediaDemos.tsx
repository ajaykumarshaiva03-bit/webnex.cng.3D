import { Camera, Dumbbell, HeartPulse, Info, Maximize2, Stethoscope, X } from 'lucide-react';
import { useState } from 'react';
import { DemoProject } from '../../types/portfolio';

interface DemoProps {
  demo: DemoProject;
  onRequestSimilar: (demoName: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 13. FITZONE — Gym & Fitness Website                                        */
/* -------------------------------------------------------------------------- */
const CLASSES = [
  { day: 'Mon', title: 'Turf Conditioning', coach: 'Coach Kabir', time: '06:30 AM', focus: 'HIIT' },
  { day: 'Wed', title: 'Barbell Strength Lab', coach: 'Coach Rhea', time: '07:30 AM', focus: 'Strength' },
  { day: 'Fri', title: 'Athletic Mobility Flow', coach: 'Coach Dev', time: '06:00 PM', focus: 'Mobility' },
];

export function FitZoneDemo({ demo, onRequestSimilar }: DemoProps) {
  const [focusFilter, setFocusFilter] = useState('All');
  const [weightKg, setWeightKg] = useState(70);
  const [heightCm, setHeightCm] = useState(174);
  const [trialClaimed, setTrialClaimed] = useState(false);

  const bmi = (weightKg / Math.pow(heightCm / 100, 2)).toFixed(1);
  const visibleClasses =
    focusFilter === 'All' ? CLASSES : CLASSES.filter((c) => c.focus === focusFilter);

  return (
    <div
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      className="min-h-screen bg-[#101214] text-white"
    >
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            className="inline-flex items-center gap-2 text-2xl font-bold tracking-wider"
          >
            <Dumbbell className="h-5 w-5 text-[#C5FF4A]" />
            <span>FITZONE CLUB</span>
          </span>
          <span className="text-xs text-gray-400">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5FF4A]">
              Strength · Conditioning · Recovery
            </p>
            <h1
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              className="mt-3 text-5xl font-bold uppercase leading-[0.95] sm:text-7xl"
            >
              TRAIN WITH PURPOSE EVERY MORNING.
            </h1>

            <div className="mt-8 flex flex-wrap gap-2">
              {['All', 'HIIT', 'Strength', 'Mobility'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFocusFilter(f)}
                  className={`min-h-[38px] rounded-xl px-4 py-1.5 text-xs font-bold cursor-pointer ${
                    focusFilter === f
                      ? 'bg-[#C5FF4A] text-[#101214]'
                      : 'border border-white/15 text-gray-300'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {visibleClasses.map((cl) => (
                <div
                  key={cl.title}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#1A1E23] p-5"
                >
                  <div>
                    <span className="text-xs font-bold text-[#C5FF4A]">
                      {cl.day} · {cl.time}
                    </span>
                    <p className="mt-1 text-lg font-bold">{cl.title}</p>
                    <p className="text-xs text-gray-400">{cl.coach}</p>
                  </div>
                  <span className="rounded-lg border border-white/15 px-3 py-1 text-xs font-semibold">
                    {cl.focus}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1A1E23] p-7 lg:col-span-5">
            <h2
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              className="text-3xl font-bold uppercase"
            >
              Quick BMI &amp; Trial Pass
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>Weight</span>
                  <span className="font-mono">{weightKg} kg</span>
                </div>
                <input
                  type="range"
                  min={45}
                  max={120}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#C5FF4A]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>Height</span>
                  <span className="font-mono">{heightCm} cm</span>
                </div>
                <input
                  type="range"
                  min={145}
                  max={205}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#C5FF4A]"
                />
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#101214] p-5 text-center">
              <p className="text-xs text-gray-400">Your Calculated BMI</p>
              <p className="mt-1 font-mono text-4xl font-bold tabular-nums text-[#C5FF4A]">
                {bmi}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setTrialClaimed(true)}
              className="mt-6 min-h-[46px] w-full rounded-xl bg-[#C5FF4A] py-3 text-sm font-bold text-[#101214] cursor-pointer"
            >
              {trialClaimed ? '1-Day Demo Guest Pass Active!' : 'Claim Free 1-Day Trial Pass'}
            </button>
            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="mt-3 min-h-[40px] w-full rounded-xl border border-white/15 py-2 text-xs font-semibold text-gray-300 cursor-pointer"
            >
              Get a Fitness Website Like This
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 14. MEDICARE PLUS — Healthcare Website                                     */
/* -------------------------------------------------------------------------- */
const DOCTORS = [
  { name: 'Dr. Meera Nair', dept: 'General Medicine', timing: '09:30 AM – 01:00 PM' },
  { name: 'Dr. Rohan Kulkarni', dept: 'Cardiology', timing: '11:00 AM – 03:00 PM' },
  { name: 'Dr. Ananya Sen', dept: 'Pediatrics', timing: '04:00 PM – 07:30 PM' },
];

export function MedicarePlusDemo({ demo, onRequestSimilar }: DemoProps) {
  const [deptFilter, setDeptFilter] = useState('All');
  const [selectedDoctor, setSelectedDoctor] = useState(DOCTORS[0]);
  const [visitMode, setVisitMode] = useState<'In-Clinic' | 'Video Call'>('In-Clinic');
  const [booked, setBooked] = useState(false);

  const visibleDoctors =
    deptFilter === 'All' ? DOCTORS : DOCTORS.filter((d) => d.dept === deptFilter);

  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-[#F0F9FF] text-[#0C4A6E]"
    >
      <header className="border-b border-[#0C4A6E]/10 bg-white px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xl font-bold">
            <HeartPulse className="h-5 w-5 text-[#0284C7]" />
            <span>Medicare Plus Clinic</span>
          </span>
          <span className="text-xs text-[#476E85]">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              Family Diagnostics &amp; Specialists
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              Clear doctor schedules &amp; stress-free clinic booking.
            </h1>

            <div className="mt-7 flex flex-wrap gap-2">
              {['All', 'General Medicine', 'Cardiology', 'Pediatrics'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDeptFilter(d)}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    deptFilter === d
                      ? 'border-[#0284C7] bg-[#0284C7] text-white'
                      : 'border-[#0C4A6E]/15 bg-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {visibleDoctors.map((doc) => {
                const active = doc.name === selectedDoctor.name;
                return (
                  <button
                    key={doc.name}
                    type="button"
                    onClick={() => {
                      setSelectedDoctor(doc);
                      setBooked(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left cursor-pointer ${
                      active
                        ? 'border-[#0284C7] bg-white shadow-sm'
                        : 'border-[#0C4A6E]/10 bg-white/80'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
                        <Stethoscope className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-base font-bold">{doc.name}</p>
                        <p className="text-xs text-[#476E85]">{doc.dept}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#0284C7]">
                      {doc.timing}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-[#0C4A6E]/12 bg-white p-7 shadow-sm lg:col-span-5">
            <h2 className="text-2xl font-bold">Request Appointment</h2>
            <p className="mt-1 text-xs text-[#476E85]">
              Specialist: <strong>{selectedDoctor.name}</strong> ({selectedDoctor.dept})
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {(['In-Clinic', 'Video Call'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setVisitMode(mode);
                    setBooked(false);
                  }}
                  className={`min-h-[42px] rounded-xl border text-xs font-bold cursor-pointer ${
                    visitMode === mode
                      ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0C4A6E]'
                      : 'border-[#0C4A6E]/15'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-[#F0F9FF] p-4 text-xs">
              <p className="font-semibold">Hours: {selectedDoctor.timing}</p>
              <p className="mt-1 text-[#476E85]">Visit type: {visitMode} Consultation</p>
            </div>

            <button
              type="button"
              onClick={() => setBooked(true)}
              className="mt-6 min-h-[46px] w-full rounded-xl bg-[#0284C7] py-3 text-sm font-semibold text-white hover:bg-[#0369A1] cursor-pointer"
            >
              {booked
                ? `Demo Appointment Noted (${visitMode})`
                : 'Confirm Demo Appointment'}
            </button>
            <button
              type="button"
              onClick={() => onRequestSimilar(demo.name)}
              className="mt-3 min-h-[40px] w-full rounded-xl border border-[#0C4A6E]/15 py-2 text-xs font-semibold cursor-pointer"
            >
              Get a Healthcare Website Like This
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 15. PIXELFRAME — Photography Portfolio                                     */
/* -------------------------------------------------------------------------- */
const PHOTO_SERIES = [
  {
    id: 'ph1',
    title: 'First Light on Alpine Ridge',
    series: 'Landscape',
    exif: '35mm · f/8 · 1/500s · ISO 100',
    tone: '#18181B',
  },
  {
    id: 'ph2',
    title: 'Concrete Atrium Noon Shadow',
    series: 'Architecture',
    exif: '50mm · f/4 · 1/1000s · ISO 200',
    tone: '#27272A',
  },
  {
    id: 'ph3',
    title: 'Monsoon Sea Wall Mist',
    series: 'Landscape',
    exif: '28mm · f/11 · 1/125s · ISO 64',
    tone: '#3F3F46',
  },
];

export function PixelframeDemo({ demo, onRequestSimilar }: DemoProps) {
  const [showExif, setShowExif] = useState(true);
  const [seriesFilter, setSeriesFilter] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const visibleShots =
    seriesFilter === 'All'
      ? PHOTO_SERIES
      : PHOTO_SERIES.filter((s) => s.series === seriesFilter);

  return (
    <div
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
      className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5]"
    >
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="inline-flex items-center gap-2 text-2xl font-semibold tracking-wider"
          >
            <Camera className="h-5 w-5 text-zinc-300" />
            <span>PIXELFRAME</span>
          </span>
          <span className="text-[11px] text-zinc-400">{demo.conceptBadge}</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">
              Monochrome Fine-Art Monograph
            </p>
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="mt-2 text-4xl font-semibold sm:text-6xl"
            >
              Silver-gelatin studies in light &amp; stillness.
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowExif((e) => !e)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs cursor-pointer hover:bg-white/10"
            >
              <Info className="h-3.5 w-3.5" />
              <span>EXIF: {showExif ? 'Visible' : 'Hidden'}</span>
            </button>

            {['All', 'Landscape', 'Architecture'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSeriesFilter(s)}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs cursor-pointer ${
                  seriesFilter === s
                    ? 'bg-[#F4F4F5] text-[#0A0A0B]'
                    : 'border border-white/15 text-zinc-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Hero Monograph Plate */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/12 bg-[#141417]">
          <div className="relative aspect-[16/9]">
            <img
              src={demo.imageUrl}
              alt="Pixelframe silver gelatin alpine mountain ridge"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/25 bg-black/75 px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-white hover:text-black"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Open Fullscreen Lightbox</span>
            </button>
          </div>
          {showExif && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3 text-xs text-zinc-400">
              <span>Plate 01 · Alpine Ridge Dawn</span>
              <span>35mm Summicron · f/8 · 1/500s · ISO 100</span>
            </div>
          )}
        </div>

        {/* Series Plates */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {visibleShots.map((shot) => (
            <div
              key={shot.id}
              className="rounded-2xl border border-white/10 bg-[#141417] p-4"
            >
              <div
                style={{ backgroundColor: shot.tone }}
                className="flex aspect-[4/3] items-end rounded-xl p-4"
              >
                <span className="text-[11px] text-zinc-300">{shot.series}</span>
              </div>
              <p className="mt-3 text-sm font-semibold">{shot.title}</p>
              {showExif && <p className="mt-1 text-[11px] text-zinc-400">{shot.exif}</p>}
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={() => onRequestSimilar(demo.name)}
            className="min-h-[44px] rounded-xl bg-[#F4F4F5] px-6 py-2.5 text-xs font-bold text-[#0A0A0B] cursor-pointer"
          >
            Build a Photography Portfolio Like This
          </button>
        </div>
      </main>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-label="Fullscreen photograph lightbox"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute right-6 top-6 rounded-full border border-white/25 p-2.5 text-white hover:bg-white hover:text-black cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={demo.imageUrl}
            alt="Fullscreen Alpine Ridge"
            referrerPolicy="no-referrer"
            className="max-h-[80vh] max-w-full rounded-lg object-contain"
          />
          <p className="mt-4 text-xs text-zinc-400">
            Plate 01 · Alpine Ridge Dawn · 35mm Summicron · f/8 · 1/500s
          </p>
        </div>
      )}
    </div>
  );
}

import { ArrowDownRight, ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { PersonalProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  profile: PersonalProfile;
  onExploreWork: () => void;
  onStartProject: () => void;
}

export function HeroSection({
  profile,
  onExploreWork,
  onStartProject,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FFFFFF] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* Subtle royal-blue ambient highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-24 top-12 h-96 w-96 rounded-full bg-gradient-to-br from-[#DBEAFE]/60 to-transparent blur-3xl" />
        <div className="absolute -left-24 bottom-8 h-80 w-80 rounded-full bg-gradient-to-tr from-[#F5F7FA] to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Prominent Identity, Typography & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#334155]"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-[#2563EB]" />
                <span className="font-display font-bold text-[#172554]">{profile.brand}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#2563EB]">{profile.availability}</span>
              </motion.div>

              {/* Prominent Name + Role Lockup */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6"
              >
                <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#172554] sm:text-5xl lg:text-[3.75rem]">
                  {profile.name}
                </h1>
                <p className="mt-2 font-display text-xl font-semibold text-[#2563EB] sm:text-2xl">
                  {profile.role}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B]">
                  <MapPin className="h-4 w-4 text-[#2563EB]" />
                  <span>{profile.location}</span>
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 font-display text-xl font-bold leading-snug text-[#172554] sm:text-2xl"
              >
                Modern, responsive websites designed to help businesses grow online.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 max-w-xl text-base leading-relaxed text-[#334155]"
              >
                I work with HTML, CSS, JavaScript, and React to turn ideas into clean, fast,
                user-friendly websites for local businesses and brands.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <MagneticButton
                  type="button"
                  onClick={onExploreWork}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-2xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  type="button"
                  onClick={onStartProject}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] px-6 py-3 text-sm font-semibold text-[#172554] transition-colors hover:bg-[#DBEAFE]"
                >
                  <span>Let&apos;s Build Together</span>
                  <ArrowUpRight className="h-4 w-4 text-[#2563EB]" />
                </MagneticButton>

                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#172554] transition-colors hover:border-[#2563EB]/40 hover:bg-[#DBEAFE]/50"
                >
                  <MessageCircle className="h-4 w-4 text-[#2563EB]" />
                  <span>WhatsApp</span>
                </a>
              </motion.div>

              {/* Unified Agency Highlight Strip */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] p-4">
                  <p className="font-display text-sm font-bold text-[#172554]">15 Demo Concepts</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">Interactive industry previews</p>
                </div>
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#DBEAFE]/60 p-4">
                  <p className="font-display text-sm font-bold text-[#172554]">Clear INR Pricing</p>
                  <p className="mt-0.5 text-xs text-[#334155]">Packages starting ₹4,999</p>
                </div>
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] p-4">
                  <p className="font-display text-sm font-bold text-[#172554]">Mobile-First Build</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">Fast &amp; easy for visitors</p>
                </div>
              </motion.div>
            </div>

            {/* Direct Contact Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2E8F0] pt-5 text-sm text-[#64748B]">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#172554] transition-colors hover:text-[#2563EB]"
              >
                <Mail className="h-4 w-4 text-[#2563EB]" />
                <span>{profile.email}</span>
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#172554] transition-colors hover:text-[#2563EB]"
              >
                <MessageCircle className="h-4 w-4 text-[#2563EB]" />
                <span>{profile.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Editorial Portrait Frame (Static Read-Only Display) */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto w-full max-w-md"
            >
              {/* Subtle cohesive backing frame */}
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-28 w-28 rounded-3xl bg-[#DBEAFE]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-28 w-28 rounded-3xl border border-[#E2E8F0] bg-[#F5F7FA]"
              />

              <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F5F7FA] p-5 shadow-[0_18px_40px_rgba(23,37,84,0.06)]">
                <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#94A3B8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                  </div>
                  <span className="text-xs font-medium text-[#64748B]">
                    {profile.brand} · {profile.shortLocation}
                  </span>
                </div>

                {/* Real Portrait */}
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF]">
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name} — ${profile.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Identity Card Footer */}
                <div className="mt-4 rounded-2xl border border-[#E2E8F0] bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-base font-bold text-[#172554]">
                        {profile.name}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#2563EB]">
                        {profile.role}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {profile.location}
                      </p>
                    </div>
                    <span className="rounded-xl bg-[#DBEAFE] px-3 py-1.5 text-[11px] font-bold tracking-wide text-[#172554]">
                      {profile.brand}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

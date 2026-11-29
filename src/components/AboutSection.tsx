import { Compass, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PersonalProfile } from '../types/portfolio';

interface AboutSectionProps {
  profile: PersonalProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="border-t border-[#E2E8F0] bg-[#F5F7FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            About Me · {profile.brand}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#172554] sm:text-5xl">
            Clean web design &amp; development from {profile.shortLocation}.
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real Profile Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-xs">
              <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA]">
                <img
                  src={profile.photoUrl}
                  alt={`${profile.name} — ${profile.role}`}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#E2E8F0]/90 bg-white/95 px-4 py-2.5 backdrop-blur-sm">
                  <p className="font-display text-sm font-bold text-[#172554]">{profile.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-[#64748B]">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>{profile.location}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Story & Focus */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center gap-6 lg:col-span-7"
          >
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[#172554]">
                  {profile.aboutHeading}
                </h3>
                <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#172554]">
                  {profile.role}
                </span>
              </div>

              {profile.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-4 text-base leading-relaxed text-[#334155]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-4 py-2 text-xs font-semibold text-[#172554] transition-colors hover:bg-[#DBEAFE]"
                >
                  <Mail className="h-4 w-4 text-[#2563EB]" />
                  <span>{profile.email}</span>
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp {profile.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2 text-sm font-bold text-[#172554]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#2563EB]">
                    <Compass className="h-4 w-4" />
                  </span>
                  <span>Design Focus</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  Clean layouts, clear readability, and responsive structure so every visitor can
                  browse comfortably on mobile or desktop.
                </p>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2 text-sm font-bold text-[#172554]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#2563EB]">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <span>Direct &amp; Honest Process</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  Built directly with HTML, CSS, JavaScript, and React—with transparent INR pricing
                  and fast WhatsApp or email communication.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

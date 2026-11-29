import { ArrowUp, Mail, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PersonalProfile } from '../types/portfolio';
import { NavSectionId } from './FloatingNavbar';

interface FooterProps {
  profile: PersonalProfile;
  onNavigate: (id: NavSectionId) => void;
}

const FOOTER_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'My Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Footer({ profile, onNavigate }: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!privacyOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [privacyOpen]);

  return (
    <>
      <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Top Row: Identity, Clean Links & Social Icons */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB] font-display text-xs font-bold text-white">
                  W
                </span>
                <span className="font-display text-base font-bold tracking-tight text-[#172554]">
                  {profile.brand}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#334155]">
                <strong className="font-semibold text-[#172554]">{profile.name}</strong> ·{' '}
                {profile.role}
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">{profile.location}</p>
            </div>

            {/* Minimal Navigation */}
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="text-sm font-medium text-[#334155] transition-colors hover:text-[#2563EB] cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Social Media & Direct Contact Icons */}
            <div className="flex items-center gap-2.5">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] text-[#172554] transition-colors hover:border-[#2563EB]/40 hover:bg-[#DBEAFE] hover:text-[#2563EB]"
              >
                <LinkedInIcon />
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] text-[#172554] transition-colors hover:border-[#2563EB]/40 hover:bg-[#DBEAFE] hover:text-[#2563EB]"
              >
                <GitHubIcon />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                title={profile.email}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] text-[#172554] transition-colors hover:border-[#2563EB]/40 hover:bg-[#DBEAFE] hover:text-[#2563EB]"
              >
                <Mail className="h-4 w-4" />
              </a>

              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${profile.whatsappDisplay}`}
                title={`WhatsApp ${profile.whatsappDisplay}`}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] text-[#172554] transition-colors hover:border-[#2563EB]/40 hover:bg-[#DBEAFE] hover:text-[#2563EB]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Bottom Legal & Utility Bar */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} {profile.brand} · {profile.name}. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="font-medium text-[#334155] underline decoration-[#E2E8F0] underline-offset-4 transition-colors hover:text-[#2563EB] hover:decoration-[#2563EB] cursor-pointer"
              >
                Privacy Policy
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-[#334155] transition-colors hover:text-[#2563EB]"
              >
                {profile.email}
              </a>

              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Scroll back to top"
                className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F5F7FA] px-2.5 py-1.5 font-medium text-[#172554] transition-colors hover:bg-[#DBEAFE] hover:text-[#2563EB] cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Clean Privacy Policy Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/40 p-4 backdrop-blur-xs"
            onClick={() => setPrivacyOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-policy-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3
                      id="privacy-policy-title"
                      className="font-display text-lg font-bold text-[#172554]"
                    >
                      Privacy Policy
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      {profile.brand} · {profile.name}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="Close privacy policy"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] text-[#334155] transition-colors hover:bg-[#DBEAFE] hover:text-[#172554] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#334155]">
                <p>
                  <strong className="font-semibold text-[#172554]">No Tracking or Cookies:</strong>{' '}
                  This portfolio website does not use advertising cookies, behavioral analytics, or
                  third-party tracking scripts.
                </p>
                <p>
                  <strong className="font-semibold text-[#172554]">Inquiry Preview Form:</strong>{' '}
                  Information entered into the project inquiry form or pricing estimator stays in
                  your browser and is not stored on a backend server.
                </p>
                <p>
                  <strong className="font-semibold text-[#172554]">Direct Communication:</strong>{' '}
                  When you choose to reach out via{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-[#2563EB] underline underline-offset-2"
                  >
                    {profile.email}
                  </a>{' '}
                  or WhatsApp ({profile.whatsappDisplay}), your message is used solely to reply to
                  your website inquiry.
                </p>
              </div>

              <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-4">
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  className="min-h-[40px] rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

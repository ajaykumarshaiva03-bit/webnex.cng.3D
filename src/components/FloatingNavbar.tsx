import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MagneticButton } from './MagneticButton';

export type NavSectionId = 'home' | 'about' | 'work' | 'services' | 'process' | 'contact';

interface FloatingNavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const NAV_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'My Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export function FloatingNavbar({ activeSection, onNavigate }: FloatingNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-8 rounded-2xl border px-5 py-3 transition-shadow duration-200 ${
          scrolled
            ? 'border-[#E2E8F0] bg-white/95 shadow-[0_12px_32px_rgba(23,37,84,0.08)]'
            : 'border-[#E2E8F0] bg-white/95 shadow-xs'
        }`}
      >
        {/* Zone 1: Clean Agency Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="group flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          aria-label="WEBNEX.CNG Home"
        >
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rounded-[3px] bg-[#2563EB] transition-transform duration-300 group-hover:rotate-45"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#172554]">
            WEBNEX.CNG
          </span>
        </button>

        {/* Zone 2: Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-1 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#2563EB]'
                    : 'text-[#334155] hover:text-[#172554]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#2563EB] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1D4ED8] sm:inline-flex"
          >
            Start a Project
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] text-[#172554] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`min-h-[44px] rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#DBEAFE] text-[#172554] font-semibold'
                      : 'bg-[#F5F7FA] text-[#334155] hover:bg-[#DBEAFE]/50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[#1D4ED8]"
          >
            Start a Project
          </button>
        </div>
      )}
    </header>
  );
}

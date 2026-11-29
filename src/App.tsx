import { MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FloatingNavbar, NavSectionId } from './components/FloatingNavbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { PricingEstimatorSection } from './components/PricingEstimatorSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectUniverseSection } from './components/ProjectUniverseSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { PERSONAL_PROFILE, WHATSAPP_URL } from './data/studioData';
import { DemoRouter } from './demos/DemoRouter';

function parseDemoSlug(pathname: string): string | null {
  const match = pathname.match(/^\/demos\/([a-z0-9-]+)\/?$/i);
  return match ? match[1].toLowerCase() : null;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const demoSlug = parseDemoSlug(pathname);

  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const profile = PERSONAL_PROFILE;

  const [contactPrefill, setContactPrefill] = useState<{
    websiteType?: string;
    budgetRange?: string;
    description?: string;
  }>({});

  // Preserve browser back and forward navigation
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Active section observer on homepage
  useEffect(() => {
    if (demoSlug) return;
    const ids: NavSectionId[] = ['home', 'about', 'work', 'services', 'process', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [demoSlug]);

  const scrollToSection = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openDemoRoute = useCallback((slug: string) => {
    const targetPath = `/demos/${slug}`;
    window.history.pushState({}, '', targetPath);
    setPathname(targetPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const returnToPortfolio = useCallback((scrollToId?: NavSectionId) => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    if (scrollToId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollToId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleRequestSimilarDemo = useCallback(
    (demoName: string) => {
      setContactPrefill({
        websiteType: 'Custom Interactive Website',
        description: `I explored the "${demoName}" demo concept on WEBNEX.CNG and would like to build a similar website for my business.`,
      });
      if (demoSlug) {
        returnToPortfolio('contact');
      } else {
        scrollToSection('contact');
      }
    },
    [demoSlug, returnToPortfolio, scrollToSection]
  );

  const handleSelectServiceForContact = useCallback(
    (serviceTitle: string) => {
      setContactPrefill({
        websiteType: serviceTitle,
        description: `I'm interested in "${serviceTitle}" for my business.`,
      });
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleSelectPlanForContact = useCallback(
    (planLabel: string, budgetLabel: string) => {
      setContactPrefill({
        websiteType: planLabel,
        budgetRange: budgetLabel,
        description: `Interested in ${planLabel} (estimated around ${budgetLabel}).`,
      });
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#334155]">
      <CustomCursor />

      <AnimatePresence mode="wait">
        {demoSlug ? (
          <motion.div
            key={`demo-${demoSlug}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <DemoRouter
              slug={demoSlug}
              onBackToPortfolio={() => returnToPortfolio('work')}
              onRequestSimilar={handleRequestSimilarDemo}
            />
          </motion.div>
        ) : (
          <motion.div
            key="main-portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <FloatingNavbar activeSection={activeSection} onNavigate={scrollToSection} />

            <main>
              <HeroSection
                profile={profile}
                onExploreWork={() => scrollToSection('work')}
                onStartProject={() => scrollToSection('contact')}
              />

              <AboutSection profile={profile} />

              <SkillsSection />

              <ServicesSection
                onSelectServiceForContact={handleSelectServiceForContact}
              />

              <ProjectUniverseSection
                onOpenDemo={openDemoRoute}
                onRequestSimilar={handleRequestSimilarDemo}
              />

              <ProcessSection />

              <PricingEstimatorSection
                onSelectPlanForContact={handleSelectPlanForContact}
              />

              <ContactSection
                profile={profile}
                prefillType={contactPrefill.websiteType}
                prefillBudget={contactPrefill.budgetRange}
                prefillDescription={contactPrefill.description}
              />
            </main>

            <Footer profile={profile} onNavigate={scrollToSection} />

            {/* Compact WhatsApp Quick Action Button */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with AJAY Kumar on WhatsApp"
              className="fixed bottom-4 right-4 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-[#1D4ED8]/20 bg-[#2563EB] px-4 text-xs font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#1D4ED8] sm:bottom-6 sm:right-6"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

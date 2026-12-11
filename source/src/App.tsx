import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { GallerySection } from './components/GallerySection';
import { HomeHeroParallax } from './components/HomeHeroParallax';
import { ProjectsSection } from './components/ProjectsSection';
import { COMPANY_INFO, SectionId } from './data/shreeBhawaniData';

const SECTION_DOM_IDS: Record<SectionId, string> = {
  home: 'section-home',
  projects: 'section-projects',
  gallery: 'section-gallery',
  contact: 'section-contact',
};

const SECTION_ORDER: SectionId[] = ['home', 'projects', 'gallery', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectsResetSignal, setProjectsResetSignal] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const triggerOffset = 140;
      let current: SectionId = 'home';

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(SECTION_DOM_IDS[id]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToSection = (section: SectionId) => {
    setMobileMenuOpen(false);
    setActiveSection(section);

    if (section === 'projects') {
      setProjectsResetSignal((n) => n + 1);
    }

    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(SECTION_DOM_IDS[section]);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F0EA] text-[#1E1D1A] font-sb-body">
      {/* Sticky 3-Zone Top Navigation Bar: Home | Projects | Gallery | Contact Us */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#F3F0EA]/90 backdrop-blur-md border-b border-[#1E1D1A]/12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 h-16 md:h-[72px] flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="font-sb-display text-lg md:text-xl font-bold tracking-tight text-[#1E1D1A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {COMPANY_INFO.firmName}
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {[
              { id: 'home' as SectionId, label: 'Home' },
              { id: 'projects' as SectionId, label: 'Projects' },
              { id: 'gallery' as SectionId, label: 'Gallery' },
            ].map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#1E1D1A] border-current font-semibold'
                      : 'text-[#5A5349] border-transparent hover:text-[#1E1D1A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'contact'
                  ? 'bg-[#E6E0D5] text-[#1E1D1A] border border-[#1E1D1A]/12'
                  : 'bg-[#9A5B2F] text-[#FAF6EE] hover:bg-[#1E1D1A] hover:text-white'
              }`}
            >
              Contact Us
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2.5 text-[#1E1D1A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF7F2] border-b border-[#1E1D1A]/12 px-6 py-4 space-y-2">
            {[
              { id: 'home' as SectionId, label: 'Home' },
              { id: 'projects' as SectionId, label: 'Projects' },
              { id: 'gallery' as SectionId, label: 'Gallery' },
              { id: 'contact' as SectionId, label: 'Contact Us' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left py-2.5 text-base font-medium cursor-pointer ${
                  activeSection === item.id ? 'text-[#9A5B2F]' : 'text-[#1E1D1A]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Four-Section Continuous Vertical Flow: HOME -> PROJECTS -> GALLERY -> CONTACT US */}
      <main>
        <div id={SECTION_DOM_IDS.home}>
          <HomeHeroParallax onNavigate={scrollToSection} />
        </div>

        <section
          id={SECTION_DOM_IDS.projects}
          className="scroll-mt-16 md:scroll-mt-[72px] border-t border-[#1E1D1A]/12"
        >
          <ProjectsSection
            onNavigateToContact={() => scrollToSection('contact')}
            sectionId={SECTION_DOM_IDS.projects}
            resetSignal={projectsResetSignal}
          />
        </section>

        <section
          id={SECTION_DOM_IDS.gallery}
          className="scroll-mt-16 md:scroll-mt-[72px] border-t border-[#1E1D1A]/12"
        >
          <GallerySection />
        </section>

        <section
          id={SECTION_DOM_IDS.contact}
          className="scroll-mt-16 md:scroll-mt-[72px] border-t border-[#1E1D1A]/12"
        >
          <ContactSection />
        </section>
      </main>

      {/* Quiet Architectural Footer */}
      <footer className="bg-[#FAF7F2] border-t border-[#1E1D1A]/12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <p className="font-sb-display text-base font-semibold text-[#1E1D1A]">
              {COMPANY_INFO.firmName}
            </p>
            <p className="mt-0.5 text-[#5A5349]">{COMPANY_INFO.companyIntroCredit}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            {[
              { id: 'home' as SectionId, label: 'Home' },
              { id: 'projects' as SectionId, label: 'Projects' },
              { id: 'gallery' as SectionId, label: 'Gallery' },
              { id: 'contact' as SectionId, label: 'Contact Us' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToSection(p.id)}
                className={`cursor-pointer ${
                  activeSection === p.id ? 'text-[#1E1D1A]' : 'text-[#5A5349]'
                } hover:text-[#1E1D1A]`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

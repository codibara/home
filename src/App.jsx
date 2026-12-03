import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Menu, Trophy, X } from 'lucide-react';
import { CodibaraLogo } from './components/CodibaraLogo';
import { WorkThumbnail } from './components/WorkThumbnail';
import { WorkDetailModal } from './components/WorkDetailModal';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { NotFoundPage } from './components/NotFoundPage';
import { CONTACT_EMAIL, NAV_ITEMS, TEAM_MEMBERS, WORKS } from './data/siteData';

function parseHashRoute() {
  const raw = window.location.hash || '#/';
  if (raw === '#/policy') return { page: 'policy', anchor: null };
  if (raw === '' || raw === '#' || raw === '#/' || raw.startsWith('#/#')) {
    const anchor = raw.startsWith('#/#') ? raw.slice(3) : null;
    return { page: 'home', anchor };
  }
  return { page: '404', anchor: null };
}

export default function App() {
  const [route, setRoute] = useState(parseHashRoute);
  const [activeSection, setActiveSection] = useState('about');
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const [selectedWork, setSelectedWork] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setRoute(next);
      setMobileMenuOpen(false);
      if (next.page === 'home' && next.anchor) {
        requestAnimationFrame(() => {
          const el = document.getElementById(next.anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      } else if (next.page === 'policy' || next.page === '404') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.page !== 'home') return;
    const ids = ['about', 'works', 'team', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -50% 0px', threshold: [0.15, 0.35] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [route.page]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  if (route.page === 'policy') return <PrivacyPolicyPage />;
  if (route.page === '404') return <NotFoundPage />;

  const activeWork = WORKS[activeWorkIdx];

  return (
    <div
      className="min-h-screen bg-[#FAF8EE] text-[#1F242A]"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      {/* Swiss Architectural Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#3E4C59] bg-[#FAF8EE]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 focus:outline-none"
            aria-label="Codibara Home"
          >
            <CodibaraLogo className="h-8 w-8" />
            <span className="font-display text-sm font-bold tracking-widest text-[#CE5B16] uppercase">
              CODIBARA®
            </span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {NAV_ITEMS.map((item, i) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`font-display relative py-1 text-xs font-semibold tracking-wider uppercase transition ${
                        isActive ? 'text-[#CE5B16]' : 'text-[#3E4C59] hover:text-[#CE5B16]'
                      }`}
                    >
                      0{i + 1} {item.label}
                      <span
                        className={`absolute right-0 bottom-0 left-0 h-0.5 bg-[#CE5B16] transition-transform duration-200 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hidden bg-[#CE5B16] px-4 py-2 font-display text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#3E4C59] sm:inline-block"
            >
              Contact ↗
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#3E4C59] bg-white text-[#3E4C59] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[#3E4C59] bg-white px-5 py-4 md:hidden"
          >
            <ul className="divide-y divide-[#E6E9EC]">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`flex w-full items-center justify-between py-3 font-display text-xs font-bold tracking-wider uppercase ${
                      activeSection === item.id ? 'text-[#CE5B16]' : 'text-[#3E4C59]'
                    }`}
                  >
                    <span>
                      0{i + 1} / {item.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Section 01: Hero & Studio Overview (Swiss Structural Grid) */}
      <section id="about" className="border-b border-[#3E4C59] bg-white">
        <div className="mx-auto grid max-w-[1280px] lg:grid-cols-12">
          {/* Left Primary Hero Column */}
          <div className="flex flex-col justify-between border-b border-[#3E4C59] p-6 sm:p-12 lg:col-span-8 lg:border-r lg:border-b-0">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-display text-xs font-bold tracking-wider uppercase">
                <span className="border border-[#DFD7B6] bg-[#F4F0D7] px-2.5 py-1 text-[#3E4C59]">
                  EST. 2023
                </span>
                <span className="text-[#CE5B16]">NORTH AMERICA / SOUTH KOREA</span>
              </div>

              <h1 className="mt-8 text-5xl leading-[0.98] font-extrabold tracking-tight text-[#1F242A] sm:text-7xl">
                FRIENDLY
                <br />
                DIGITAL
                <br />
                <span className="text-[#CE5B16]">PRODUCTS.</span>
              </h1>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#E6E9EC] pt-6 sm:flex-row sm:items-end">
              <p className="max-w-md text-sm leading-relaxed text-[#5C6570] sm:text-base">
                Small team, big curiosity. Like a capybara, we build friendly digital products that
                get along effortlessly with everyday life.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('works')}
                className="shrink-0 bg-[#3E4C59] px-6 py-3 font-display text-xs font-bold tracking-wider text-[#F4F0D7] uppercase transition hover:bg-[#CE5B16] hover:text-white"
              >
                Index of Works ↓
              </button>
            </div>
          </div>

          {/* Right Architectural Column (3-Capybara Illustration + Studio Metadata + Metrics) */}
          <div className="flex flex-col justify-between bg-[#FAF8EE] lg:col-span-4">
            <div className="border-b border-[#3E4C59] bg-[#F4F0D7] px-5 pt-7 pb-5">
              <div className="mx-auto flex h-48 max-w-sm items-end justify-center gap-3">
                <img
                  src="/assets/Joshua-mobile.png"
                  alt="Joshua capybara character"
                  className="h-44 w-1/3 object-contain object-bottom"
                />
                <img
                  src="/assets/Tony-mobile.png"
                  alt="Koo capybara character with laptop"
                  className="h-40 w-1/3 object-contain object-bottom"
                />
                <img
                  src="/assets/Soy-mobile.png"
                  alt="Soyeong capybara character"
                  className="h-40 w-1/3 object-contain object-bottom"
                />
              </div>
            </div>

            {/* Balanced Studio Info Strip */}
            <div className="border-b border-[#3E4C59] bg-[#FAF8EE] px-6 py-5">
              <p className="font-display text-[11px] font-bold tracking-widest text-[#CE5B16] uppercase">
                Studio Profile
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3E4C59]">
                Product · Design · Full-Stack Engineering — independent studio shipping iOS, web
                apps, and playful experiments.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-2 inline-block font-display text-xs font-semibold text-[#3E4C59] underline decoration-[#CE5B16]/50 underline-offset-4 transition hover:text-[#CE5B16]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {/* 2-Column Studio Metrics */}
            <div className="grid grid-cols-2 divide-x divide-[#3E4C59] bg-white">
              <div className="p-6">
                <p className="font-display text-3xl font-bold text-[#CE5B16]">
                  {String(WORKS.length).padStart(2, '0')}
                </p>
                <p className="mt-1 font-display text-[11px] font-semibold tracking-wider text-[#5C6570] uppercase">
                  Products
                </p>
              </div>
              <div className="p-6">
                <p className="font-display text-3xl font-bold text-[#3E4C59]">02</p>
                <p className="mt-1 font-display text-[11px] font-semibold tracking-wider text-[#5C6570] uppercase">
                  Awards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Interactive Swiss Works Index */}
      <section id="works" className="border-b border-[#3E4C59] bg-white">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3E4C59] bg-[#FAF8EE] px-5 py-5 sm:px-8">
            <h2 className="font-display text-sm font-bold tracking-widest text-[#3E4C59] uppercase">
              02 / Selected Works Index
            </h2>
            <span className="font-display text-xs text-[#5C6570]">
              SELECT A ROW TO INSPECT ({activeWorkIdx + 1} / {WORKS.length})
            </span>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left Index Rows */}
            <div
              role="tablist"
              aria-label="Selected Works"
              className="divide-y divide-[#3E4C59] border-b border-[#3E4C59] lg:col-span-6 lg:border-r lg:border-b-0"
            >
              {WORKS.map((work, i) => {
                const isSelected = i === activeWorkIdx;
                return (
                  <button
                    key={work.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveWorkIdx(i)}
                    className={`flex w-full items-start justify-between gap-4 px-5 py-6 text-left transition sm:px-8 ${
                      isSelected
                        ? 'bg-[#CE5B16] text-white'
                        : 'bg-white text-[#1F242A] hover:bg-[#FAF8EE]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-display text-xs opacity-75">0{i + 1}</span>
                        <span className="text-xl font-extrabold tracking-tight">{work.title}</span>
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          isSelected ? 'text-white/90' : 'text-[#5C6570]'
                        }`}
                      >
                        {work.subtitle}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 px-2.5 py-1 font-display text-[10px] font-bold uppercase ${
                        isSelected
                          ? 'bg-[#F4F0D7] text-[#3E4C59]'
                          : 'border border-[#E6E9EC] bg-[#FAF8EE] text-[#3E4C59]'
                      }`}
                    >
                      {work.categoryBadge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Active Project Preview Panel */}
            <div className="flex flex-col justify-between bg-[#FAF8EE] p-6 sm:p-10 lg:col-span-6">
              <div>
                <div className="h-60 overflow-hidden border border-[#3E4C59] bg-white">
                  <WorkThumbnail workId={activeWork.id} />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-extrabold text-[#1F242A]">{activeWork.title}</h3>
                  {activeWork.awardBadge && (
                    <a
                      href={activeWork.awardBadge.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-[#DFD7B6] bg-[#F4F0D7] px-2.5 py-1 font-display text-[11px] font-bold text-[#CE5B16] transition hover:bg-[#EFE7C2]"
                    >
                      <Trophy className="h-3 w-3" /> {activeWork.awardBadge.label}
                    </a>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3E4C59]">{activeWork.overview}</p>

                <ul className="mt-4 space-y-1.5 border-t border-[#DFD8B8] pt-4">
                  {activeWork.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs text-[#5C6570]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#CE5B16]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD8B8] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedWork(activeWork)}
                  className="font-display text-xs font-bold text-[#3E4C59] uppercase underline underline-offset-4 transition hover:text-[#CE5B16]"
                >
                  Full Case Study
                </button>
                {activeWork.liveUrl ? (
                  <a
                    href={activeWork.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-[#3E4C59] px-4 py-2 font-display text-xs font-bold text-[#F4F0D7] uppercase transition hover:bg-[#CE5B16] hover:text-white"
                  >
                    Launch App <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-display text-[11px] font-semibold text-[#5C6570] uppercase">
                    {activeWork.marketTag}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Team Matrix (3 Makers: Joshua, Koo, Soyeong) */}
      <section id="team" className="border-b border-[#3E4C59] bg-white">
        <div className="mx-auto max-w-[1280px]">
          <div className="border-b border-[#3E4C59] bg-[#E6E9EC] px-5 py-5 sm:px-8">
            <h2 className="font-display text-sm font-bold tracking-widest text-[#3E4C59] uppercase">
              03 / Team — Seamless · Social · Like a Capybara
            </h2>
          </div>
          <div className="grid divide-y divide-[#3E4C59] md:grid-cols-3 md:divide-x md:divide-y-0">
            {TEAM_MEMBERS.map((m, i) => (
              <article key={m.name} className="group p-7 transition hover:bg-[#FAF8EE] sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold text-[#CE5B16]">0{i + 1}</span>
                  <span className="font-display text-[11px] text-[#5C6570] uppercase">
                    Codibara
                  </span>
                </div>
                <div className="my-6 flex h-48 items-center justify-center border border-[#E6E9EC] bg-white p-3">
                  <img
                    src={m.image}
                    alt={`${m.name}, ${m.role} capybara character`}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-2xl font-extrabold text-[#1F242A]">{m.name}</h3>
                <p className="mt-1 font-display text-xs font-bold tracking-wider text-[#CE5B16] uppercase">
                  {m.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5C6570]">{m.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04: Full-Bleed Burnt Orange Contact Band */}
      <section id="contact" className="bg-[#CE5B16] px-5 py-20 text-white sm:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-xs font-bold tracking-widest text-[#F4F0D7] uppercase">
              04 / Contact
            </p>
            <h2 className="mt-3 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              LET&apos;S BUILD SOMETHING
              <br />
              FRIENDLY TOGETHER.
            </h2>
            <p className="mt-3 max-w-md text-sm text-[#F4F0D7]/90">
              Interested in collaborating, sharing feedback, or learning more about our products?
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 bg-[#F4F0D7] px-6 py-3.5 font-display text-xs font-bold tracking-wider text-[#1F242A] uppercase transition hover:bg-white"
            >
              <Mail className="h-4 w-4" /> Send Email
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy Codibara email address"
              className="inline-flex items-center gap-2 border border-[#F4F0D7]/60 px-6 py-3.5 font-display text-xs font-bold tracking-wider text-white uppercase transition hover:bg-white/10"
            >
              {copiedEmail ? (
                <Check className="h-4 w-4 text-[#F4F0D7]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copiedEmail ? 'Copied!' : CONTACT_EMAIL}
            </button>
          </div>
        </div>
      </section>

      {/* Slate Navy Footer */}
      <footer className="bg-[#3E4C59] px-5 py-10 font-display text-xs text-[#F4F0D7]/80 sm:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <CodibaraLogo className="h-7 w-7" color="#F4F0D7" />
            <p className="font-bold text-[#F4F0D7]">© CODIBARA. ALL RIGHTS RESERVED.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#/policy" className="underline underline-offset-4 hover:text-white">
              PRIVACY POLICY
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Detail Modal */}
      <WorkDetailModal work={selectedWork} onClose={() => setSelectedWork(null)} />
    </div>
  );
}

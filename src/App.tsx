import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { defaultPortfolioData } from './data/defaultPortfolio.ts';
import { type Language } from './i18n/translations.ts';
import type { PortfolioData, ProjectCategory } from './types/portfolio.ts';
import { TopNav, type PageRoute } from './components/TopNav.tsx';
import { HomeView } from './components/HomeView.tsx';

const WorkView = lazy(() =>
  import('./components/WorkView.tsx').then((m) => ({ default: m.WorkView }))
);
const AboutView = lazy(() =>
  import('./components/AboutView.tsx').then((m) => ({ default: m.AboutView }))
);
const CaseStudyView = lazy(() =>
  import('./components/CaseStudyView.tsx').then((m) => ({ default: m.CaseStudyView }))
);
const ContactView = lazy(() =>
  import('./components/ContactView.tsx').then((m) => ({ default: m.ContactView }))
);
const AdminView = lazy(() =>
  import('./components/AdminView.tsx').then((m) => ({ default: m.AdminView }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal.tsx').then((m) => ({ default: m.ResumeModal }))
);

interface RouteState {
  route: PageRoute;
  slug: string | null;
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home') return { route: 'home', slug: null };
  if (raw === 'work' || raw === 'index') return { route: 'work', slug: null };
  if (raw.startsWith('work/')) {
    return { route: 'case-study', slug: raw.slice('work/'.length) };
  }
  if (raw === 'about') return { route: 'about', slug: null };
  if (raw === 'contact') return { route: 'contact', slug: null };
  if (raw === 'admin') return { route: 'admin', slug: null };
  return { route: 'home', slug: null };
}

function routeToHash(route: PageRoute, slug: string | null = null): string {
  if (route === 'home') return '#home';
  if (route === 'case-study' && slug) return `#work/${slug}`;
  return `#${route}`;
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(defaultPortfolioData);
  const [routeState, setRouteState] = useState<RouteState>(() => parseHash());
  const [lang] = useState<Language>('en');
  const [workFilter, setWorkFilter] = useState<'All' | ProjectCategory>('All');
  const [resumeOpen, setResumeOpen] = useState(false);

  const historyStackRef = useRef<RouteState[]>([parseHash()]);
  const pendingBackTargetRef = useRef<RouteState | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    let active = true;
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PortfolioData | null) => {
        if (active && data && data.profile && Array.isArray(data.projects)) {
          setPortfolio(data);
        }
      })
      .catch(() => {
        // Keep bundled defaultPortfolioData if server unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseHash();
      pendingBackTargetRef.current = null;
      const stack = historyStackRef.current;
      const top = stack[stack.length - 1];
      if (!top || top.route !== parsed.route || top.slug !== parsed.slug) {
        const prev = stack.length > 1 ? stack[stack.length - 2] : null;
        if (prev && prev.route === parsed.route && prev.slug === parsed.slug) {
          historyStackRef.current = stack.slice(0, -1);
        } else {
          historyStackRef.current = [...stack, parsed];
        }
      }
      setRouteState(parsed);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const navigate = (route: PageRoute, slug: string | null = null) => {
    const nextState: RouteState = { route, slug };
    const targetHash = routeToHash(route, slug);

    if (routeState.route === route && routeState.slug === slug) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    historyStackRef.current = [...historyStackRef.current, nextState];
    try {
      window.history.pushState(nextState, '', targetHash);
    } catch {
      window.location.hash = targetHash;
    }
    setRouteState(nextState);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const goBack = () => {
    const stack = historyStackRef.current;
    if (stack.length > 1) {
      const nextStack = stack.slice(0, -1);
      const target = nextStack[nextStack.length - 1];
      historyStackRef.current = nextStack;
      pendingBackTargetRef.current = target;

      try {
        window.history.back();
      } catch {
        // Ignore and handle immediately below
      }

      window.setTimeout(() => {
        if (pendingBackTargetRef.current === target) {
          pendingBackTargetRef.current = null;
          const targetHash = routeToHash(target.route, target.slug);
          try {
            window.history.replaceState(target, '', targetHash);
          } catch {
            // Ignore replaceState failure
          }
          setRouteState(target);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 60);
      return;
    }

    if (routeState.route !== 'home') {
      navigate('home');
    }
  };

  const openProject = (slug: string) => {
    navigate('case-study', slug);
  };

  const activeCaseStudy =
    routeState.route === 'case-study' && routeState.slug
      ? portfolio.projects.find((p) => p.slug === routeState.slug) ??
        portfolio.projects[0]
      : null;

  const scrollToSelectedWork = () => {
    const attemptScroll = (remaining: number) => {
      const target = document.getElementById('project-gallery');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (remaining > 0) {
        window.requestAnimationFrame(() => attemptScroll(remaining - 1));
      }
    };

    if (routeState.route === 'home') {
      attemptScroll(0);
      return;
    }

    const nextState: RouteState = { route: 'home', slug: null };
    historyStackRef.current = [...historyStackRef.current, nextState];
    try {
      window.history.pushState(nextState, '', '#home');
    } catch {
      window.location.hash = '#home';
    }
    setRouteState(nextState);
    window.requestAnimationFrame(() => attemptScroll(10));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#202020]">
      <TopNav
        activeRoute={routeState.route}
        lang={lang}
        onNavigate={(r) => {
          if (r === 'work') {
            scrollToSelectedWork();
            return;
          }
          navigate(r);
        }}
      />

      <main className="flex-1 min-w-0">
        {routeState.route === 'home' && (
          <HomeView
            lang={lang}
            onOpenProject={openProject}
          />
        )}

        <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
          {routeState.route === 'work' && (
            <WorkView
              projects={portfolio.projects}
              lang={lang}
              initialCategory={workFilter}
              onOpenProject={openProject}
              onBack={goBack}
            />
          )}

          {routeState.route === 'about' && <AboutView />}

          {routeState.route === 'case-study' && activeCaseStudy && (
            <CaseStudyView
              key={activeCaseStudy.slug}
              project={activeCaseStudy}
              allProjects={portfolio.projects}
              lang={lang}
              onBackToWork={() => navigate('home')}
              onOpenProject={openProject}
              onContactWithContext={() => navigate('contact')}
            />
          )}

          {routeState.route === 'contact' && (
            <ContactView
              profile={portfolio.profile}
              lang={lang}
              onBack={goBack}
            />
          )}

          {routeState.route === 'admin' && (
            <AdminView
              portfolio={portfolio}
              onPortfolioUpdated={(next) => setPortfolio(next)}
              onExitAdmin={() => navigate('home')}
            />
          )}
        </Suspense>
      </main>

      {/* Homepage-only Centered Editorial Footer */}
      {routeState.route === 'home' && (
        <footer className="mt-auto bg-[#FAF9F6] border-t border-[#E8E6DF] no-print">
          <div className="max-w-[1600px] mx-auto px-4 min-[360px]:px-5 md:px-12 lg:px-[80px] py-14 sm:py-20 md:py-28 text-center">
            <p className="font-sans text-[11px] md:text-[12px] tracking-[0.18em] uppercase text-[#777570]">
              Inquiries &amp; Collaborations
            </p>

            <button
              type="button"
              onClick={() => navigate('contact')}
              className="mt-4 sm:mt-5 inline-block group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202020]"
            >
              <span className="font-display font-medium text-[clamp(1.75rem,5.2vw,4.5rem)] leading-[1.08] tracking-[-0.03em] text-[#202020] group-hover:opacity-70 transition-opacity duration-200">
                Let&apos;s create{' '}
                <span className="font-serif-italic font-normal tracking-[-0.015em] border-b border-transparent group-hover:border-[#202020] transition-colors duration-300">
                  something.
                </span>
              </span>
            </button>

            <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[#E8E6DF] flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-2 font-sans text-[13px] text-[#777570]">
              <span>Halyn Lee</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span>Toronto, Canada</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span>© 2026</span>
            </div>
          </div>
        </footer>
      )}

      {resumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            profile={portfolio.profile}
            open={resumeOpen}
            onClose={() => setResumeOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

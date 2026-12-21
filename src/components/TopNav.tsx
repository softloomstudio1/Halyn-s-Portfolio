import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COPY, type Language } from '../i18n/translations.ts';

export type PageRoute =
  | 'home'
  | 'work'
  | 'about'
  | 'contact'
  | 'case-study'
  | 'admin';

interface TopNavProps {
  activeRoute: PageRoute;
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { route: PageRoute; labelKey: 'work' | 'about' }[] = [
  { route: 'work', labelKey: 'work' },
  { route: 'about', labelKey: 'about' },
];

export function TopNav({ activeRoute, lang, onNavigate }: TopNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = COPY[lang].nav;

  const handleNav = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  const isItemActive = (route: PageRoute) =>
    route === 'about'
      ? activeRoute === 'about'
      : activeRoute === 'home' ||
        activeRoute === 'work' ||
        activeRoute === 'case-study';

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E8E6DF] no-print">
      <div className="max-w-[1600px] mx-auto px-4 min-[360px]:px-5 md:px-12 lg:px-[80px] h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
        <button
          type="button"
          onClick={() => handleNav('home')}
          aria-label="halyn. home"
          className="font-display text-[19px] sm:text-[20px] font-semibold tracking-[-0.04em] lowercase text-[#202020] hover:opacity-65 transition-opacity duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202020] cursor-pointer"
        >
          halyn.
        </button>

        {/* Desktop Minimal Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 lg:gap-9">
          {NAV_ITEMS.map(({ route, labelKey }) => {
            const isActive = isItemActive(route);
            return (
              <button
                key={route}
                type="button"
                onClick={() => handleNav(route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 font-sans text-[13px] lg:text-[14px] tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202020] ${
                  isActive
                    ? 'text-[#202020] font-medium'
                    : 'text-[#777570] hover:text-[#202020]'
                }`}
              >
                {t[labelKey]}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#202020] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile Minimal Menu Toggle */}
        <button
          type="button"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden -mr-2 p-2 text-[#202020] hover:opacity-65 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202020]"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden bg-[#FAF9F6] border-t border-[#E8E6DF] px-4 min-[360px]:px-5 py-3"
        >
          <ul className="flex flex-col divide-y divide-[#E8E6DF]">
            {NAV_ITEMS.map(({ route, labelKey }) => {
              const isActive = isItemActive(route);
              return (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => handleNav(route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left py-3.5 font-sans text-[15px] tracking-[0.01em] transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[#202020] font-medium'
                        : 'text-[#777570] hover:text-[#202020]'
                    }`}
                  >
                    <span
                      className={
                        isActive
                          ? 'border-b border-[#202020] pb-0.5'
                          : undefined
                      }
                    >
                      {t[labelKey]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

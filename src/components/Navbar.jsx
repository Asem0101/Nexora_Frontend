import React from 'react';
import { Languages, Sun, Moon } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function Navbar({ activePage, onNavigate, onOpenAuth }) {
  const { theme, toggleLang, toggleTheme, t } = usePreferences();

  // Primary navigation tabs across the platform
  const navItems = [
    { id: 'discover', label: t.nav.discover, target: 'discover' },
    { id: 'career-tracks', label: t.nav.careerTracks, target: 'career-tracks' },
    { id: 'roadmaps', label: t.nav.roadmaps, target: 'roadmap' },
    { id: 'career-paths', label: t.nav.careerPaths, target: 'career-paths' },
    { id: 'opportunities', label: t.nav.opportunities, target: 'opportunities' },
    { id: 'my-profile', label: t.nav.myProfile, target: 'my-profile' },
  ];

  const handleNavClick = (item) => {
    if (item.target && onNavigate) {
      onNavigate(item.target);
    }
  };

  const isItemActive = (item) => {
    if (item.id === 'roadmaps' && activePage === 'roadmap') return true;
    return activePage === item.id;
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-[#0B1026]/95 border-white/10 text-white backdrop-blur-md'
          : 'bg-white/95 border-slate-200 text-[#0B1026] backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand logo and tagline */}
        <button
          type="button"
          onClick={() => onNavigate && onNavigate('discover')}
          className="flex items-center gap-2.5 text-start shrink-0 cursor-pointer group"
        >
          <span className="w-8 h-8 rounded-xl bg-[#625BF6] text-white font-extrabold text-base flex items-center justify-center shadow-md shadow-[#625BF6]/30">
            N
          </span>
          <div className="leading-none">
            <span className="block text-sm font-extrabold tracking-wide">
              NEXORA
            </span>
            <span
              className={`block text-[9px] font-semibold tracking-wider uppercase mt-0.5 ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              LEARN. GROW. LEAD.
            </span>
          </div>
        </button>

        {/* Center navigation links */}
        <nav className="hidden lg:flex items-center gap-6 h-full">
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative h-full flex items-center text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? theme === 'dark'
                      ? 'text-white'
                      : 'text-[#0B1026]'
                    : theme === 'dark'
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-[#0B1026]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#625BF6] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right utility controls: Language switch, Theme toggle, Sign in, Get started */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Language toggle button (EN / AR) */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className={`h-9 px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              theme === 'dark'
                ? 'bg-[#111733] border-white/10 text-slate-200 hover:border-[#625BF6]/60'
                : 'bg-[#F5F7FB] border-slate-200 text-[#0B1026] hover:border-[#625BF6]/60'
            }`}
          >
            <Languages className="w-3.5 h-3.5 text-[#625BF6]" />
            <span>{t.nav.langSwitchLabel}</span>
          </button>

          {/* Theme toggle button (Light / Dark) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
              theme === 'dark'
                ? 'bg-[#111733] border-white/10 text-amber-300 hover:border-[#625BF6]/60'
                : 'bg-[#F5F7FB] border-slate-200 text-[#0B1026] hover:border-[#625BF6]/60'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Sign in button */}
          <button
            type="button"
            onClick={() => onOpenAuth && onOpenAuth('signin')}
            className={`hidden sm:inline-flex h-9 px-3.5 rounded-xl text-xs font-bold items-center justify-center transition-colors cursor-pointer ${
              theme === 'dark'
                ? 'text-slate-200 hover:text-white'
                : 'text-[#0B1026] hover:text-[#625BF6]'
            }`}
          >
            {t.nav.signIn}
          </button>

          {/* Primary Get started CTA */}
          <button
            type="button"
            onClick={() => onOpenAuth && onOpenAuth('signup')}
            className="h-9 px-4 rounded-xl bg-[#625BF6] hover:bg-[#5149e5] text-white text-xs font-bold flex items-center justify-center shadow-md shadow-[#625BF6]/25 transition-colors cursor-pointer"
          >
            {t.nav.getStarted}
          </button>
        </div>
      </div>
    </header>
  );
}

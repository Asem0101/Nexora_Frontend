import React, { useState } from 'react';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CareerTracksSection from './components/CareerTracksSection';
import FooterSection from './components/FooterSection';
import SiteFooter from './components/SiteFooter';
import CareerTracksPage from './pages/CareerTracksPage';
import RoadmapPage from './pages/RoadmapPage';
import { usePreferences } from './context/PreferencesContext';

export default function App() {
  const { theme, t } = usePreferences();

  // Store which main page is currently displayed ('discover', 'career-tracks', or 'roadmap')
  const [activePage, setActivePage] = useState('discover');

  // Store authentication modal state ('signin', 'signup', or null when closed)
  const [authModal, setAuthModal] = useState(null);

  // Switch page and jump immediately to the top so new pages start from the beginning
  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-[#0B1026] text-white'
          : 'bg-[#F5F7FB] text-[#151A2D]'
      }`}
    >
      {/* Persistent top navigation bar across all pages */}
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenAuth={(mode) => setAuthModal(mode)}
      />

      {/* Wrapper with key={activePage} so React replays the fade animation whenever activePage changes */}
      <div key={activePage} className="animate-page-fade">
        {/* Render Discover page sections */}
        {activePage === 'discover' && (
          <>
            <HeroSection
              onExploreTracks={() => navigateTo('career-tracks')}
              onHowItWorks={() => navigateTo('roadmap')}
            />

            <CareerTracksSection
              onSelectTrack={() => navigateTo('roadmap')}
              onViewAllTracks={() => navigateTo('career-tracks')}
            />

            <FooterSection />

            <SiteFooter onNavigate={navigateTo} />
          </>
        )}

        {/* Render Career Tracks page */}
        {activePage === 'career-tracks' && (
          <CareerTracksPage
            onSelectTrack={() => navigateTo('roadmap')}
            onNavigate={(target) => {
              if (target === 'career-tracks') navigateTo('career-tracks');
              else navigateTo('discover');
            }}
          />
        )}

        {/* Render Roadmap page */}
        {activePage === 'roadmap' && (
          <RoadmapPage
            onSelectStage={(stage) => console.log('Selected stage:', stage.id)}
            onNavigate={(target) => {
              if (target === 'career-tracks') navigateTo('career-tracks');
              else navigateTo('discover');
            }}
          />
        )}
      </div>

      {/* Modal dialog for Sign in / Get started actions */}
      {authModal && (
        <div className="fixed inset-0 z-50 bg-[#0B1026]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`rounded-2xl border max-w-md w-full p-6 shadow-2xl transition-colors ${
              theme === 'dark'
                ? 'bg-[#111733] border-white/10 text-white'
                : 'bg-white border-slate-200 text-[#0B1026]'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold">
                {authModal === 'signin' ? t.nav.signIn : t.nav.getStarted}
              </h3>
              <button
                type="button"
                onClick={() => setAuthModal(null)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-white/10 text-slate-300 hover:text-white'
                    : 'bg-[#F5F7FB] text-slate-500 hover:text-[#0B1026]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAuthModal(null);
                navigateTo('roadmap');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  University email
                </label>
                <input
                  type="email"
                  required
                  placeholder="student@nexora.edu"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#625BF6] ${
                    theme === 'dark'
                      ? 'bg-[#0B1026] border-white/10 text-white'
                      : 'bg-white border-slate-200 text-[#0B1026]'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#625BF6] ${
                    theme === 'dark'
                      ? 'bg-[#0B1026] border-white/10 text-white'
                      : 'bg-white border-slate-200 text-[#0B1026]'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#625BF6] hover:bg-[#5149e5] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {authModal === 'signin' ? t.nav.signIn : t.nav.getStarted}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useState } from 'react';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CareerTracksSection from './components/CareerTracksSection';
import FooterSection from './components/FooterSection';
import SiteFooter from './components/SiteFooter';
import CareerTracksPage from './pages/CareerTracksPage';
import RoadmapPage from './pages/RoadmapPage';
import CareerPathsPage from './pages/CareerPathsPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import MyProfilePage from './pages/MyProfilePage';
import { usePreferences } from './context/PreferencesContext';

export default function App() {
  const { theme, t } = usePreferences();

  // Store which main page is currently displayed
  const [activePage, setActivePage] = useState('discover');

  // Store authentication modal state ('signin', 'signup', or null when closed)
  const [authModal, setAuthModal] = useState(null);

  // Store validation error for auth forms
  const [authError, setAuthError] = useState('');

  // Switch page and jump immediately to the top so new pages start from the beginning
  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeAuthModal = () => {
    setAuthModal(null);
    setAuthError('');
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
        onOpenAuth={(mode) => {
          setAuthError('');
          setAuthModal(mode);
        }}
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
            onNavigate={navigateTo}
          />
        )}

        {/* Render Roadmap page */}
        {activePage === 'roadmap' && (
          <RoadmapPage
            onSelectStage={(stage) => console.log('Selected stage:', stage.id)}
            onNavigate={navigateTo}
          />
        )}

        {/* Render Career Paths page */}
        {activePage === 'career-paths' && (
          <CareerPathsPage
            onExploreLevel={(level) => console.log('Selected level:', level.id)}
            onNavigate={navigateTo}
          />
        )}

        {/* Render Opportunities page */}
        {activePage === 'opportunities' && (
          <OpportunitiesPage onNavigate={navigateTo} />
        )}

        {/* Render My Profile page */}
        {activePage === 'my-profile' && (
          <MyProfilePage onNavigate={navigateTo} />
        )}
      </div>

      {/* Modal dialog for Sign in / Get started actions */}
      {authModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1026]/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeAuthModal}
        >
          <div
            className={`rounded-2xl border max-w-md w-full p-6 shadow-2xl transition-colors max-h-[90vh] overflow-y-auto ${
              theme === 'dark'
                ? 'bg-[#111733] border-white/10 text-white'
                : 'bg-white border-slate-200 text-[#0B1026]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-extrabold">
                  {authModal === 'signin' ? t.nav.signIn : t.nav.getStarted}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {authModal === 'signin'
                    ? 'Welcome back — sign in to continue your roadmap.'
                    : 'Create your student profile to track skills and internships.'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeAuthModal}
                className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer shrink-0 ${
                  theme === 'dark'
                    ? 'bg-white/10 text-slate-300 hover:text-white'
                    : 'bg-[#F5F7FB] text-slate-500 hover:text-[#0B1026]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {authModal === 'signin' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  closeAuthModal();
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
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400/70 focus:outline-none focus:border-[#625BF6] ${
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
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400/70 focus:outline-none focus:border-[#625BF6] ${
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
                  {t.nav.signIn}
                </button>
              </form>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const password = String(formData.get('password') || '');
                  const confirmPassword = String(formData.get('confirmPassword') || '');

                  if (password !== confirmPassword) {
                    setAuthError('Passwords do not match.');
                    return;
                  }

                  closeAuthModal();
                  navigateTo('my-profile');
                }}
                className="space-y-3.5"
              >
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Full name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Full name"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400/70 focus:outline-none focus:border-[#625BF6] ${
                      theme === 'dark'
                        ? 'bg-[#0B1026] border-white/10 text-white'
                        : 'bg-white border-slate-200 text-[#0B1026]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    University email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="email@gmail.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400/70 focus:outline-none focus:border-[#625BF6] ${
                      theme === 'dark'
                        ? 'bg-[#0B1026] border-white/10 text-white'
                        : 'bg-white border-slate-200 text-[#0B1026]'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Target track
                    </label>
                    <select
                      name="track"
                      defaultValue="Full Stack .NET"
                      className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#625BF6] ${
                        theme === 'dark'
                          ? 'bg-[#0B1026] border-white/10 text-white'
                          : 'bg-white border-slate-200 text-[#0B1026]'
                      }`}
                    >
                      <option value="Frontend Development">Frontend Development</option>
                      <option value="Full Stack .NET">Full Stack .NET</option>
                      <option value="Backend & APIs">Backend & APIs</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      University & year
                    </label>
                    <input
                      type="text"
                      name="universityYear"
                      placeholder="CS · Senior year"
                      className={`w-full px-3 py-2.5 rounded-xl border text-sm placeholder:text-slate-400/70 focus:outline-none focus:border-[#625BF6] ${
                        theme === 'dark'
                          ? 'bg-[#0B1026] border-white/10 text-white'
                          : 'bg-white border-slate-200 text-[#0B1026]'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      required
                      minLength={8}
                      placeholder="Min. 8 characters"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400/70 focus:outline-none focus:border-[#625BF6] ${
                        theme === 'dark'
                          ? 'bg-[#0B1026] border-white/10 text-white'
                          : 'bg-white border-slate-200 text-[#0B1026]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Confirm password
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      required
                      minLength={8}
                      placeholder="Repeat password"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm placeholder:text-slate-400/70 focus:outline-none focus:border-[#625BF6] ${
                        theme === 'dark'
                          ? 'bg-[#0B1026] border-white/10 text-white'
                          : 'bg-white border-slate-200 text-[#0B1026]'
                      }`}
                    />
                  </div>
                </div>

                {authError && (
                  <p className="text-xs font-semibold text-rose-500">{authError}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#625BF6] hover:bg-[#5149e5] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.nav.getStarted}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { Sparkles, ChevronRight, Play, BarChart2, Target } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function HeroSection({ onExploreTracks, onHowItWorks }) {
  const { theme, lang } = usePreferences();
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  // Student avatar initials displayed in the social proof stack
  const studentInitials = ['MA', 'SK', 'LN', '+2k'];

  // Trust bar audience labels below the hero split
  const audienceGroups = isAr
    ? ['الطلاب', 'الجامعات', 'الخريجين', 'قادة المستقبل']
    : ['Students', 'Universities', 'Graduates', 'Future leaders'];

  return (
    <section
      className={`w-full overflow-hidden transition-colors duration-200 ${
        isDark ? 'bg-[#0B1026] text-white' : 'bg-[#F5F7FB] text-[#0B1026]'
      }`}
    >
      {/* Main split hero container */}
      <div className="relative max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">

        {/* Left column: Headline, subcopy, CTA buttons, and social proof */}
        <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-12 lg:ps-16 lg:pe-8 py-16 z-10">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#625BF6]/10 text-[#625BF6] text-[11px] font-bold tracking-wider uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isAr ? 'مستقبلك المهني بوضوح' : 'YOUR CAREER, WITH CLARITY'}
            </span>
          </div>

          <h1
            className={`text-4xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.1] tracking-tight mb-6 ${
              isDark ? 'text-white' : 'text-[#0B1026]'
            }`}
          >
            {isAr ? 'اختر المسار الذي' : 'Find the path that'}{' '}
            <span className="text-[#625BF6] block">
              {isAr ? 'يناسب قدراتك.' : 'fits your potential.'}
            </span>
          </h1>

          <p
            className={`text-base sm:text-lg max-w-lg leading-relaxed mb-8 ${
              isDark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {isAr
              ? 'استكشف المسارات المهنية، وأتقن المهارات المطلوبة في السوق، وحوّل سنوات دراستك الجامعية إلى مستقبل مهني واثق.'
              : 'Explore career tracks, master in-demand skills, and turn your university years into a confident professional future.'}
          </p>

          {/* Primary and secondary CTA button group */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button
              type="button"
              onClick={onExploreTracks}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#625BF6] hover:bg-[#5149e5] text-white text-sm font-semibold shadow-md shadow-[#625BF6]/20 transition-all cursor-pointer"
            >
              <span>
                {isAr ? 'استكشف المسارات' : 'Explore career tracks'}
              </span>
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>

            <button
              type="button"
              onClick={onHowItWorks}
              className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border text-sm font-semibold shadow-xs transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#111733] hover:bg-[#182147] text-white border-white/15'
                  : 'bg-white hover:bg-slate-50 text-[#0B1026] border-slate-200/80'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isAr ? 'كيف تعمل ' : 'How it works'}</span>
            </button>
          </div>

          {/* Student community social proof row */}
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2.5 rtl:space-x-reverse">
              {studentInitials.map((item) => (
                <div
                  key={item}
                  className={`w-9 h-9 rounded-full bg-[#625BF6]/15 border-2 flex items-center justify-center text-[11px] font-bold text-[#625BF6] ${
                    isDark ? 'border-[#0B1026]' : 'border-[#F5F7FB]'
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <span
                className={`text-sm font-bold ${
                  isDark ? 'text-white' : 'text-[#0B1026]'
                }`}
              >
                {isAr ? '+2,400 طالب' : '2,400+ students'}
              </span>
              <span className="text-xs text-slate-400">
                {isAr
                  ? 'يبنون مستقبلهم مع نيكسورا'
                  : 'building their future with Nexora'}
              </span>
            </div>
          </div>
        </div>

        {/* Right column: Angled navy visual panel with hero photo and floating stat cards */}
        <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-full">
          <div
            className="hidden lg:block absolute inset-y-0 -left-12 w-36 bg-[#0B1026] z-10"
            style={{ clipPath: 'polygon(35% 0, 100% 0, 65% 100%, 0% 100%)' }}
          />

          <div
            className="relative w-full h-full bg-[#0B1026] overflow-hidden"
            style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0% 100%)' }}
          >
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
              alt="Students collaborating on career tracks"
              className="w-full h-full object-cover object-center opacity-80 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1026] via-[#0B1026]/55 to-[#625BF6]/25" />
          </div>

          <div
            className={`absolute top-12 right-6 sm:right-10 z-20 rounded-2xl px-4 py-3 shadow-xl border flex items-center gap-3 transition-colors ${
              isDark
                ? 'bg-[#111733] border-white/10 text-white'
                : 'bg-white border-slate-100 text-[#0B1026]'
            }`}
          >
            <div className="w-9 h-9 rounded-xl bg-[#625BF6]/10 flex items-center justify-center text-[#625BF6]">
              <BarChart2 className="w-4 h-4" />
            </div>
            <div>
              <p
                className={`text-base font-extrabold leading-none ${
                  isDark ? 'text-white' : 'text-[#0B1026]'
                }`}
              >
                +18%
              </p>
              <p className="text-[10px] font-medium text-slate-400 mt-1">
                {isAr ? 'تقدم التعلم' : 'Learning progress'}
              </p>
            </div>
          </div>

          <div
            className={`absolute bottom-14 left-6 sm:left-14 z-20 rounded-2xl px-5 py-4 shadow-xl border flex items-center gap-3.5 transition-colors ${
              isDark
                ? 'bg-[#111733] border-white/10 text-white'
                : 'bg-white border-slate-100 text-[#0B1026]'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-[#625BF6]/10 flex items-center justify-center text-[#625BF6]">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                {isAr ? 'أفضل تطابق لك' : 'YOUR TOP MATCH'}
              </span>
              <p
                className={`text-sm font-bold mt-0.5 ${
                  isDark ? 'text-white' : 'text-[#0B1026]'
                }`}
              >
                {isAr ? 'مهندس واجهات أمامية' : 'Frontend Engineer'}
              </p>
              <span className="block text-[11px] font-semibold text-[#17B58C] mt-0.5">
                {isAr ? 'توافق مهني 94%' : '94% career fit'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom audience trust strip */}
      <div
        className={`w-full border-y transition-colors duration-200 ${
          isDark
            ? 'bg-[#111733] border-white/10'
            : 'bg-white border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-center gap-6 sm:gap-12">
          <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
            {isAr ? 'ذكاء مهني مخصص لـ' : 'CAREER INTELLIGENCE FOR'}
          </span>
          {audienceGroups.map((group) => (
            <span
              key={group}
              className={`text-sm font-semibold transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-400 hover:text-[#0B1026]'
              }`}
            >
              {group}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
import React from 'react';
import { Target, Layers, Code2, Briefcase } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function FooterSection() {
  const { theme, lang } = usePreferences();
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  // Four steps explaining how Nexora guides students from exploration to career launch
  const steps = [
    {
      number: '01',
      title: isAr ? 'اكتشف المسار المناسب' : 'Discover your fit',
      description: isAr
        ? 'استكشف المسارات التي تتوافق مع اهتماماتك.'
        : 'Explore paths aligned to your interests.',
      icon: Target,
      highlighted: false,
    },
    {
      number: '02',
      title: isAr ? 'اتبع خارطة الطريق' : 'Follow your roadmap',
      description: isAr
        ? 'تقدّم عبر مراحل تعليمية منظمة وواضحة.'
        : 'Progress through structured learning stages.',
      icon: Layers,
      highlighted: false,
    },
    {
      number: '03',
      title: isAr ? 'ابنِ مهارات جاهزة للعمل' : 'Build job-ready skills',
      description: isAr
        ? 'تدرّب على أدوات ومشاريع عملية حقيقية.'
        : 'Practice with real tools and projects.',
      icon: Code2,
      highlighted: false,
    },
    {
      number: '04',
      title: isAr ? 'انطلق في مسيرتك المهنية' : 'Launch your career',
      description: isAr
        ? 'اعثر على الأدوار والفرص المناسبة لك.'
        : 'Find roles and opportunities that fit.',
      icon: Briefcase,
      highlighted: false,
    },
  ];

  return (
    <footer className="w-full bg-[#0B1026] text-white py-20 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left column: Eyebrow, main heading, and supporting statement */}
        <div className="lg:col-span-5">
          <span className="block text-[11px] font-bold tracking-widest text-[#625BF6] uppercase mb-4">
            {isAr ? 'كيف تعمل نيكسورا' : 'HOW NEXORA WORKS'}
          </span>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight mb-6 text-white">
            {isAr ? 'من التردد إلى' : 'From unsure to'}{' '}
            <span className="block text-white">
              {isAr ? 'الانطلاق بثبات.' : 'unstoppable.'}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            {isAr
              ? 'نحوّل عدم اليقين المهني إلى خطة واضحة وقابلة للتنفيذ مصممة لأهدافك.'
              : 'We turn career uncertainty into a clear, actionable plan personalized for your goals.'}
          </p>
        </div>

        {/* Right column: 2x2 grid of numbered informational step cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.number}
                className={`rounded-2xl p-6 border transition-colors duration-200 ${
                  step.highlighted
                    ? 'bg-[#1D1B4B]/80 border-[#625BF6]/60 shadow-lg shadow-[#625BF6]/10'
                    : isDark
                      ? 'bg-[#111733] border-white/10 hover:border-[#625BF6]/40'
                      : 'bg-[#111733] border-white/10 hover:border-[#625BF6]/40'
                }`}
              >
                {/* Step index number */}
                <span className="block text-xs font-semibold text-slate-400 mb-6">
                  {step.number}
                </span>

                {/* Step icon */}
                <div className="mb-4 text-[#625BF6]">
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Step title and short description */}
                <h3 className="text-base font-bold text-white mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </footer>
  );
}
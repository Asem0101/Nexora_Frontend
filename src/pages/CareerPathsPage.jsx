import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SiteFooter from '../components/SiteFooter';
import { usePreferences } from '../context/PreferencesContext';

export default function CareerPathsPage({ onExploreLevel, onNavigate }) {
  const { theme, lang } = usePreferences();
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  // Career progression levels shown on the Career Paths page
  const levels = [
    {
      id: 'junior',
      badge: isAr ? 'مبتدئ' : 'JUNIOR',
      badgeStyle: isDark
        ? 'bg-[#1689E8]/20 text-[#6ab8ff]'
        : 'bg-[#1689E8]/10 text-[#1689E8]',
      title: isAr ? 'ابنِ وتعلّم وساهم' : 'Build, learn, contribute',
      salary: '$55k–$78k',
      highlights: isAr
        ? [
            'إتقان تقني أساسي',
            'تعاون عبر الفرق',
            'وعي بالمنتج والمستخدم',
          ]
        : [
            'Core technical proficiency',
            'Cross-team collaboration',
            'Product and user awareness',
          ],
      cta: isAr ? 'استكشف المسؤوليات' : 'Explore responsibilities',
    },
    {
      id: 'mid-level',
      badge: isAr ? 'متوسط الخبرة' : 'MID-LEVEL',
      badgeStyle: isDark
        ? 'bg-[#625BF6]/20 text-[#a5a0ff]'
        : 'bg-[#625BF6]/10 text-[#625BF6]',
      title: isAr ? 'امتلك الميزات ووجّه غيرك' : 'Own features and mentor',
      salary: '$78k–$105k',
      highlights: isAr
        ? [
            'إتقان تقني أساسي',
            'تعاون عبر الفرق',
            'وعي بالمنتج والمستخدم',
          ]
        : [
            'Core technical proficiency',
            'Cross-team collaboration',
            'Product and user awareness',
          ],
      cta: isAr ? 'استكشف المسؤوليات' : 'Explore responsibilities',
    },
    {
      id: 'senior',
      badge: isAr ? 'أول / خبير' : 'SENIOR',
      badgeStyle: isDark
        ? 'bg-[#17B58C]/20 text-[#4ce0b8]'
        : 'bg-[#17B58C]/10 text-[#17B58C]',
      title: isAr ? 'قد الأنظمة والاستراتيجية' : 'Lead systems and strategy',
      salary: '$105k–$145k',
      highlights: isAr
        ? [
            'إتقان تقني أساسي',
            'تعاون عبر الفرق',
            'وعي بالمنتج والمستخدم',
          ]
        : [
            'Core technical proficiency',
            'Cross-team collaboration',
            'Product and user awareness',
          ],
      cta: isAr ? 'استكشف المسؤوليات' : 'Explore responsibilities',
    },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#0B1026] text-white' : 'bg-[#F5F7FB] text-[#151A2D]'
      }`}
    >
      <main className="w-full py-16">
        <div className="max-w-7xl mx-auto px-6">

          {/* Centered page header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="block text-[11px] font-bold tracking-widest text-[#625BF6] uppercase mb-3">
              {isAr ? 'التطور المهني' : 'CAREER PROGRESSION'}
            </span>
            <h1
              className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 ${
                isDark ? 'text-white' : 'text-[#0B1026]'
              }`}
            >
              {isAr
                ? 'شاهد إلى أين يمكن لمهاراتك أن تأخذك'
                : 'See where your skills can take you'}
            </h1>
            <p
              className={`text-sm sm:text-base ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {isAr
                ? 'استكشف المسؤوليات والمهارات ونمو الرواتب في كل مستوى مهني.'
                : 'Explore responsibilities, skills, and salary growth at every career level.'}
            </p>
          </div>

          {/* Three-column career level cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {levels.map((level) => (
              <article
                key={level.id}
                onClick={() => onExploreLevel && onExploreLevel(level)}
                className={`group rounded-2xl border p-7 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  isDark
                    ? 'bg-[#111733] border-white/10 hover:border-[#625BF6]/50 hover:shadow-lg hover:shadow-black/30'
                    : 'bg-white border-slate-200/80 hover:border-[#625BF6]/40 hover:shadow-lg hover:shadow-slate-200/50'
                }`}
              >
                <div>
                  {/* Top row: level badge aligned safely above the title */}
                  <div className="flex items-center justify-end mb-5">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${level.badgeStyle}`}
                    >
                      {level.badge}
                    </span>
                  </div>

                  {/* Card title and salary range */}
                  <h2
                    className={`text-xl font-bold mb-2 group-hover:text-[#625BF6] transition-colors ${
                      isDark ? 'text-white' : 'text-[#0B1026]'
                    }`}
                  >
                    {level.title}
                  </h2>
                  <p className="text-sm font-bold text-[#625BF6] mb-5">
                    {level.salary}
                  </p>

                  {/* Core highlights list */}
                  <ul className="space-y-2.5 mb-7">
                    {level.highlights.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2.5 text-xs sm:text-sm ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#17B58C] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card footer action */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onExploreLevel && onExploreLevel(level);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#625BF6] hover:text-[#5149e5] transition-colors cursor-pointer self-start"
                >
                  <span>{level.cta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </article>
            ))}
          </div>

        </div>
      </main>

      {/* Shared subpage footer */}
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}

import React from 'react';
import { Check } from 'lucide-react';
import SiteFooter from '../components/SiteFooter';
import { usePreferences } from '../context/PreferencesContext';

export default function RoadmapPage({ onSelectStage, onNavigate }) {
  const { theme, lang } = usePreferences();
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  // Overall roadmap progress summary
  const progressStats = {
    percentage: 28,
    summary: isAr
      ? '12 من 43 موضوعاً مكتمل · سلسلة 5 أسابيع'
      : '12 of 43 topics complete · 5 week streak',
  };

  // Ordered timeline stages for the Frontend Engineering roadmap
  const roadmapStages = [
    {
      id: 'web-foundations',
      step: 1,
      statusKey: 'COMPLETED',
      status: isAr ? 'مكتمل' : 'COMPLETED',
      duration: isAr ? '6 أسابيع' : '6 WEEKS',
      title: isAr ? 'أساسيات الويب' : 'Web Foundations',
      description: isAr
        ? 'أتقن المفاهيم الأساسية من خلال دروس مركزة وتطبيق عملي ومشروع ملف أعمال.'
        : 'Master the core concepts through focused lessons, hands-on practice, and a portfolio project.',
      tags: isAr
        ? ['12 درساً', '3 مشاريع', 'شهادة']
        : ['12 lessons', '3 projects', 'Certificate'],
    },
    {
      id: 'javascript-mastery',
      step: 2,
      statusKey: 'IN PROGRESS',
      status: isAr ? 'قيد التنفيذ' : 'IN PROGRESS',
      duration: isAr ? '8 أسابيع' : '8 WEEKS',
      title: isAr ? 'إتقان JavaScript' : 'JavaScript Mastery',
      description: isAr
        ? 'أتقن المفاهيم الأساسية من خلال دروس مركزة وتطبيق عملي ومشروع ملف أعمال.'
        : 'Master the core concepts through focused lessons, hands-on practice, and a portfolio project.',
      tags: isAr
        ? ['12 درساً', '3 مشاريع', 'شهادة']
        : ['12 lessons', '3 projects', 'Certificate'],
    },
    {
      id: 'modern-react',
      step: 3,
      statusKey: 'LOCKED',
      status: isAr ? 'مغلق' : 'LOCKED',
      duration: isAr ? '10 أسابيع' : '10 WEEKS',
      title: isAr ? 'React الحديث' : 'Modern React',
      description: isAr
        ? 'أتقن المفاهيم الأساسية من خلال دروس مركزة وتطبيق عملي ومشروع ملف أعمال.'
        : 'Master the core concepts through focused lessons, hands-on practice, and a portfolio project.',
      tags: isAr
        ? ['12 درساً', '3 مشاريع', 'شهادة']
        : ['12 lessons', '3 projects', 'Certificate'],
    },
    {
      id: 'production-engineering',
      step: 4,
      statusKey: 'LOCKED',
      status: isAr ? 'مغلق' : 'LOCKED',
      duration: isAr ? '12 أسبوعاً' : '12 WEEKS',
      title: isAr ? 'هندسة الإنتاج' : 'Production Engineering',
      description: isAr
        ? 'أتقن المفاهيم الأساسية من خلال دروس مركزة وتطبيق عملي ومشروع ملف أعمال.'
        : 'Master the core concepts through focused lessons, hands-on practice, and a portfolio project.',
      tags: isAr
        ? ['12 درساً', '3 مشاريع', 'شهادة']
        : ['12 lessons', '3 projects', 'Certificate'],
    },
  ];

  // Visual styles per stage status (COMPLETED, IN PROGRESS, LOCKED)
  const getStatusStyles = (statusKey) => {
    switch (statusKey) {
      case 'COMPLETED':
        return {
          badge: isDark
            ? 'bg-[#17B58C]/20 text-[#4ce0b8]'
            : 'bg-[#17B58C]/15 text-[#0F8A6A]',
          node: 'bg-[#17B58C] text-white border-[#17B58C]',
          cardBorder: isDark
            ? 'border-white/10 hover:border-[#17B58C]/60'
            : 'border-slate-200/80 hover:border-[#17B58C]/50',
        };
      case 'IN PROGRESS':
        return {
          badge: isDark
            ? 'bg-[#625BF6]/20 text-[#a5a0ff]'
            : 'bg-[#625BF6]/12 text-[#625BF6]',
          node: 'bg-[#625BF6] text-white border-[#625BF6] shadow-md shadow-[#625BF6]/25',
          cardBorder: isDark
            ? 'border-[#625BF6]/50 hover:border-[#625BF6]'
            : 'border-[#625BF6]/30 hover:border-[#625BF6]/60',
        };
      default:
        return {
          badge: isDark
            ? 'bg-white/5 text-slate-400'
            : 'bg-slate-100 text-slate-500',
          node: isDark
            ? 'bg-[#111733] text-slate-400 border-white/15'
            : 'bg-white text-slate-400 border-slate-200',
          cardBorder: isDark
            ? 'border-white/10 hover:border-white/20'
            : 'border-slate-200/70 hover:border-slate-300',
        };
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#0B1026] text-white' : 'bg-[#F8FAFC] text-[#0B1026]'
      }`}
    >
      <main className="w-full py-16">
        <div className="max-w-5xl mx-auto px-6">

          {/* Page header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="block text-[11px] font-bold tracking-widest text-[#625BF6] uppercase mb-3">
              {isAr ? 'خطة التعلم الخاصة بك' : 'YOUR LEARNING PLAN'}
            </span>
            <h1
              className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 ${
                isDark ? 'text-white' : 'text-[#0B1026]'
              }`}
            >
              {isAr
                ? 'طريق هندسة الواجهات الأمامية'
                : 'Frontend Engineering Roadmap'}
            </h1>
            <p
              className={`text-sm sm:text-base ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {isAr
                ? 'مسار منظم من الأساسيات وحتى أول دور احترافي لك.'
                : 'A structured path from fundamentals to your first professional role.'}
            </p>
          </div>

          {/* Overall progress card */}
          <div
            className={`rounded-2xl border px-6 py-5 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
              isDark
                ? 'bg-[#111733] border-white/10'
                : 'bg-white border-slate-200/80'
            }`}
          >
            {/* Percentage and label */}
            <div className="shrink-0">
              <p
                className={`text-xl sm:text-2xl font-extrabold leading-none ${
                  isDark ? 'text-white' : 'text-[#0B1026]'
                }`}
              >
                {progressStats.percentage}%
              </p>
              <span className="text-[11px] text-slate-400 mt-1 block">
                {isAr ? 'التقدم الكلي' : 'Overall progress'}
              </span>
            </div>

            {/* Progress bar track and fill */}
            <div
              className={`flex-1 w-full h-2 rounded-full overflow-hidden ${
                isDark ? 'bg-white/10' : 'bg-slate-100'
              }`}
            >
              <div
                className="h-full bg-[#625BF6] rounded-full transition-all duration-300"
                style={{ width: `${progressStats.percentage}%` }}
              />
            </div>

            {/* Completed topics and streak text */}
            <span className="text-xs text-slate-400 shrink-0">
              {progressStats.summary}
            </span>
          </div>

          {/* Vertical timeline with stage cards */}
          <div className="relative space-y-6">
            {/* Continuous vertical timeline line */}
            <div
              aria-hidden="true"
              className={`hidden sm:block absolute top-5 bottom-5 w-[1.5px] ${
                isAr ? 'right-5' : 'left-5'
              } ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}
            />

            {roadmapStages.map((stage) => {
              const styles = getStatusStyles(stage.statusKey);
              const isCompleted = stage.statusKey === 'COMPLETED';
              const isLocked = stage.statusKey === 'LOCKED';

              return (
                <div
                  key={stage.id}
                  className="relative flex items-start gap-5 sm:gap-8"
                >
                  {/* Timeline indicator circle */}
                  <div
                    className={`relative z-10 w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-6 ${styles.node}`}
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <span>{stage.step}</span>
                    )}
                  </div>

                  {/* Stage content card */}
                  <article
                    onClick={() => onSelectStage && onSelectStage(stage)}
                    className={`flex-1 rounded-2xl border p-6 sm:p-7 transition-all duration-200 cursor-pointer hover:shadow-md ${
                      isDark ? 'bg-[#111733]' : 'bg-white'
                    } ${styles.cardBorder}`}
                  >
                    {/* Top meta row: status badge on left, duration on right */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase ${styles.badge}`}
                      >
                        {stage.status}
                      </span>
                      <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        {stage.duration}
                      </span>
                    </div>

                    {/* Stage title and description */}
                    <h2
                      className={`text-xl sm:text-2xl font-bold mb-2 ${
                        isDark ? 'text-white' : 'text-[#0B1026]'
                      }`}
                    >
                      {stage.title}
                    </h2>
                    <p
                      className={`text-sm leading-relaxed mb-5 ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {stage.description}
                    </p>

                    {/* Deliverable / content pill tags */}
                    <div className="flex flex-wrap items-center gap-2">
                      {stage.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                            isLocked
                              ? isDark
                                ? 'bg-[#0B1026]/60 text-slate-500 border-white/10'
                                : 'bg-[#F8FAFC] text-slate-400 border-slate-200/70'
                              : isDark
                                ? 'bg-[#0B1026] text-slate-300 border-white/10'
                                : 'bg-[#F5F7FB] text-slate-600 border-slate-200/80'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

        </div>
      </main>

      {/* Shared subpage footer */}
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}
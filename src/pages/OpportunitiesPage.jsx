import React, { useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
  CheckCircle2,
} from 'lucide-react';
import SiteFooter from '../components/SiteFooter';
import { usePreferences } from '../context/PreferencesContext';

export default function OpportunitiesPage({ onNavigate }) {
  const { theme, lang } = usePreferences();
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  // Search query, type filter, and filter drawer state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('ALL');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Selected job for the details modal and submitted applications
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [appliedIds, setAppliedIds] = useState([]);

  // Curated internships and entry-level roles
  const opportunities = [
    {
      id: 'frontend-intern-careem',
      mark: 'C',
      typeKey: 'INTERNSHIP',
      typeLabel: isAr ? 'تدريب' : 'INTERNSHIP',
      typeStyle: isDark
        ? 'bg-[#625BF6]/20 text-[#a5a0ff]'
        : 'bg-[#625BF6]/10 text-[#625BF6]',
      role: isAr ? 'متدرب هندسة واجهات أمامية' : 'Frontend Engineer Intern',
      company: 'Careem',
      meta: isAr
        ? 'دبي · هجين · مستوى مبتدئ'
        : 'Dubai · Hybrid · Entry level',
      posted: isAr ? 'منذ يوم واحد' : 'Posted 1d ago',
      skills: ['React', 'TypeScript', 'Git'],
      about: isAr
        ? 'انضم إلى فريق منتج تعاوني، وابنِ تجارب موجهة للمستخدمين، وتطوّر من خلال إرشاد تقني منظم.'
        : 'Join a collaborative product team, build customer-facing experiences, and grow through structured mentorship.',
    },
    {
      id: 'junior-react-sary',
      mark: 'S',
      typeKey: 'FULL-TIME',
      typeLabel: isAr ? 'دوام كامل' : 'FULL-TIME',
      typeStyle: isDark
        ? 'bg-[#1689E8]/20 text-[#6ab8ff]'
        : 'bg-[#1689E8]/10 text-[#1689E8]',
      role: isAr ? 'مطور React مبتدئ' : 'Junior React Developer',
      company: 'Sary',
      meta: isAr
        ? 'الرياض · من المقر · مستوى مبتدئ'
        : 'Riyadh · On-site · Entry level',
      posted: isAr ? 'منذ يومين' : 'Posted 2d ago',
      skills: ['React', 'TypeScript', 'Git'],
      about: isAr
        ? 'طوّر واجهات لوحات التحكم واربطها بالخدمات البرمجية مع الالتزام بأفضل ممارسات الكود.'
        : 'Build dashboard views and integrate APIs while following clean component standards.',
    },
    {
      id: 'ui-engineer-tamara',
      mark: 'T',
      typeKey: 'FULL-TIME',
      typeLabel: isAr ? 'دوام كامل' : 'FULL-TIME',
      typeStyle: isDark
        ? 'bg-[#1689E8]/20 text-[#6ab8ff]'
        : 'bg-[#1689E8]/10 text-[#1689E8]',
      role: isAr ? 'مهندس واجهات مستخدم' : 'UI Engineer',
      company: 'Tamara',
      meta: isAr
        ? 'عن بُعد · الشرق الأوسط · مستوى مبتدئ'
        : 'Remote · MENA · Entry level',
      posted: isAr ? 'منذ 3 أيام' : 'Posted 3d ago',
      skills: ['React', 'TypeScript', 'Git'],
      about: isAr
        ? 'حوّل أنظمة التصميم إلى مكونات متجاوبة تدعم اللغتين العربية والإنجليزية بسلاسة.'
        : 'Translate design systems into responsive interfaces with smooth RTL and LTR support.',
    },
    {
      id: 'web-intern-microsoft',
      mark: 'M',
      typeKey: 'INTERNSHIP',
      typeLabel: isAr ? 'تدريب' : 'INTERNSHIP',
      typeStyle: isDark
        ? 'bg-[#625BF6]/20 text-[#a5a0ff]'
        : 'bg-[#625BF6]/10 text-[#625BF6]',
      role: isAr ? 'متدرب تطوير ويب' : 'Web Development Intern',
      company: 'Microsoft',
      meta: isAr
        ? 'القاهرة · هجين · مستوى مبتدئ'
        : 'Cairo · Hybrid · Entry level',
      posted: isAr ? 'منذ 4 أيام' : 'Posted 4d ago',
      skills: ['React', 'TypeScript', 'Git'],
      about: isAr
        ? 'ساهم في اختبارات الواجهات، ومراجعة الكود، وبناء أدوات داخلية بجانب مهندسي الفرق.'
        : 'Contribute to UI testing, code reviews, and internal tooling alongside engineering mentors.',
    },
  ];

  // Filter opportunities by search query and employment type
  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return opportunities.filter((item) => {
      const matchesType =
        selectedType === 'ALL' || item.typeKey === selectedType;
      const matchesQuery =
        !q ||
        item.role.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.skills.some((s) => s.toLowerCase().includes(q));
      return matchesType && matchesQuery;
    });
  }, [searchQuery, selectedType, isAr]);

  const handleApply = (id) => {
    setAppliedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const isSelectedApplied = selectedOpportunity
    ? appliedIds.includes(selectedOpportunity.id)
    : false;

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#0B1026] text-white' : 'bg-[#F5F7FB] text-[#151A2D]'
      }`}
    >
      <main className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6">
          {/* Centered page header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="block text-[11px] font-bold tracking-widest text-[#625BF6] uppercase mb-3">
              {isAr ? 'مختارة لمسارك' : 'CURATED FOR YOUR PATH'}
            </span>
            <h1
              className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 ${
                isDark ? 'text-white' : 'text-[#0B1026]'
              }`}
            >
              {isAr
                ? 'فرص تدفعك للأمام'
                : 'Opportunities that move you forward'}
            </h1>
            <p
              className={`text-sm sm:text-base ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {isAr
                ? 'تدريبات ووظائف للمبتدئين مطابقة لمهاراتك وأهدافك.'
                : 'Internships and entry-level roles matched to your skills and goals.'}
            </p>
          </div>

          {/* Search bar and All filters trigger */}
          <div className="max-w-4xl mx-auto mb-10">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isAr
                      ? 'المسمى الوظيفي أو المهارة أو الشركة'
                      : 'Job title, skill, or company'
                  }
                  className={`w-full ps-11 pe-4 py-3 rounded-xl border text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#625BF6] transition-colors ${
                    isDark
                      ? 'bg-[#111733] border-white/10 text-white'
                      : 'bg-white border-slate-200 text-[#0B1026]'
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={() => setIsFilterOpen((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                  isFilterOpen || selectedType !== 'ALL'
                    ? 'bg-[#625BF6]/10 border-[#625BF6] text-[#625BF6]'
                    : isDark
                      ? 'bg-[#111733] border-white/10 text-white hover:bg-[#182147]'
                      : 'bg-white border-slate-200 text-[#0B1026] hover:bg-slate-50'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{isAr ? 'كل الفلاتر' : 'All filters'}</span>
              </button>
            </div>

            {isFilterOpen && (
              <div
                className={`mt-3 p-3.5 rounded-xl border flex flex-wrap items-center gap-2 ${
                  isDark
                    ? 'bg-[#111733] border-white/10'
                    : 'bg-white border-slate-200/80'
                }`}
              >
                {[
                  { label: isAr ? 'الكل' : 'All', value: 'ALL' },
                  { label: isAr ? 'تدريب' : 'Internship', value: 'INTERNSHIP' },
                  {
                    label: isAr ? 'دوام كامل' : 'Full-time',
                    value: 'FULL-TIME',
                  },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSelectedType(opt.value)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedType === opt.value
                        ? 'bg-[#625BF6] text-white'
                        : isDark
                          ? 'bg-[#0B1026] text-slate-300 border border-white/10'
                          : 'bg-[#F5F7FB] text-slate-600 border border-slate-200/70'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Main listings + sticky sidebar card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-4">
              {filteredOpportunities.length > 0 ? (
                filteredOpportunities.map((item) => (
                  <article
                    key={item.id}
                    className={`rounded-2xl border p-6 transition-colors ${
                      isDark
                        ? 'bg-[#111733] border-white/10 hover:border-[#625BF6]/50'
                        : 'bg-white border-slate-200/80 hover:border-[#625BF6]/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#0B1026] text-white font-extrabold text-sm flex items-center justify-center shrink-0 border border-white/10">
                          {item.mark}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase ${item.typeStyle}`}
                            >
                              {item.typeLabel}
                            </span>
                            <span className="text-xs text-slate-400 sm:hidden">
                              {item.posted}
                            </span>
                          </div>

                          <h2
                            className={`text-lg font-bold mb-1 ${
                              isDark ? 'text-white' : 'text-[#0B1026]'
                            }`}
                          >
                            {item.role}
                          </h2>
                          <p
                            className={`text-xs font-semibold mb-0.5 ${
                              isDark ? 'text-slate-200' : 'text-[#0B1026]'
                            }`}
                          >
                            {item.company}
                          </p>
                          <p className="text-xs text-slate-400 mb-3.5">
                            {item.meta}
                          </p>

                          <div className="flex flex-wrap items-center gap-2">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                                  isDark
                                    ? 'bg-[#0B1026] text-slate-300 border-white/10'
                                    : 'bg-[#F5F7FB] text-slate-600 border-slate-200/70'
                                }`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                        <span className="hidden sm:inline text-xs text-slate-400">
                          {item.posted}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedOpportunity(item)}
                          className="text-xs font-semibold text-[#625BF6] hover:text-[#5149e5] transition-colors cursor-pointer"
                        >
                          {isAr ? 'عرض الدور' : 'View role'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div
                  className={`text-center py-12 rounded-2xl border ${
                    isDark
                      ? 'bg-[#111733] border-white/10'
                      : 'bg-white border-slate-200/80'
                  }`}
                >
                  <p className="text-sm font-semibold mb-1">
                    {isAr ? 'لا توجد فرص مطابقة' : 'No matching opportunities'}
                  </p>
                  <p className="text-xs text-slate-400">
                    {isAr
                      ? 'جرّب تغيير كلمة البحث أو الفلتر.'
                      : 'Try adjusting your search term or filter.'}
                  </p>
                </div>
              )}
            </div>

            {/* Dark profile match card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-2xl bg-[#0B1026] text-white p-6 border border-white/10">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#a5a0ff] mb-4">
                  <Sparkles className="w-4 h-4" />
                </div>

                <h3 className="text-lg font-bold mb-2">
                  {isAr ? 'حسّن تطابق الفرص' : 'Improve your matches'}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-5">
                  {isAr
                    ? 'أكمل ملف مهاراتك لفتح ترشيحات أدوار مخصصة لك.'
                    : 'Complete your skills profile to unlock personalized role recommendations.'}
                </p>

                <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden mb-3">
                  <div
                    className="h-full bg-[#625BF6] rounded-full"
                    style={{ width: '68%' }}
                  />
                </div>

                <p className="text-[10px] font-bold tracking-wider uppercase text-slate-400 mb-5">
                  {isAr ? 'قوة الملف · 68%' : 'PROFILE STRENGTH · 68%'}
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('my-profile')}
                  className="w-full py-3 rounded-xl bg-[#625BF6] hover:bg-[#5149e5] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {isAr ? 'إكمال الملف الشخصي' : 'Complete profile'}
                </button>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Role details modal matching reference layout */}
      {selectedOpportunity && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1026]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedOpportunity(null)}
        >
          <div
            className={`w-full max-w-xl rounded-3xl border p-7 sm:p-8 shadow-2xl ${
              isDark
                ? 'bg-[#111733] border-white/10 text-white'
                : 'bg-white border-slate-200 text-[#0B1026]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <span
                className={`px-3 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase ${selectedOpportunity.typeStyle}`}
              >
                {selectedOpportunity.typeLabel}
              </span>

              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedOpportunity(null)}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#0B1026] border-white/10 text-slate-300 hover:text-white'
                    : 'bg-[#F5F7FB] border-slate-200 text-slate-500 hover:text-[#0B1026]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              {selectedOpportunity.role}
            </h3>
            <p
              className={`text-sm font-bold ${
                isDark ? 'text-slate-200' : 'text-[#0B1026]'
              }`}
            >
              {selectedOpportunity.company}
            </p>
            <p className="text-xs text-slate-400 mt-0.5 mb-6">
              {selectedOpportunity.meta}
            </p>

            <div
              className={`rounded-2xl border p-5 mb-6 ${
                isDark
                  ? 'bg-[#0B1026]/70 border-white/10'
                  : 'bg-white border-slate-200/90'
              }`}
            >
              <h4 className="text-sm font-bold mb-1.5">
                {isAr ? 'عن هذه الفرصة' : 'About this opportunity'}
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {selectedOpportunity.about}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleApply(selectedOpportunity.id)}
              className={`w-full py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isSelectedApplied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#625BF6] hover:bg-[#5149e5] text-white'
              }`}
            >
              {isSelectedApplied && <CheckCircle2 className="w-4 h-4" />}
              <span>
                {isSelectedApplied
                  ? isAr
                    ? 'تم التقديم'
                    : 'Applied'
                  : isAr
                    ? 'قدّم الآن'
                    : 'Apply now'}
              </span>
            </button>
          </div>
        </div>
      )}

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}

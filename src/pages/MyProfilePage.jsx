import React, { useState } from 'react';
import { Pencil, X } from 'lucide-react';
import SiteFooter from '../components/SiteFooter';
import { usePreferences } from '../context/PreferencesContext';

export default function MyProfilePage({ onNavigate }) {
  const { theme, lang } = usePreferences();
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  // Editable profile state
  const [profile, setProfile] = useState({
    name: 'CS Student',
    initials: 'AT',
    headline: 'Computer Science student',
    trackTag: 'Frontend Development',
    statusTag: 'Open to internships',
  });

  // Edit profile modal state
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(profile);

  // Career readiness percentage (SVG circular progress)
  const readiness = 72;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - readiness / 100);

  // Skill bars matching the reference layout
  const skills = [
    { name: 'JavaScript', value: 90 },
    { name: 'React', value: 78 },
    { name: 'UI Design', value: 66 },
    { name: 'Git', value: 54 },
  ];

  const openEditModal = () => {
    setDraft(profile);
    setIsEditing(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const parts = draft.name.trim().split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');
    setProfile({
      ...draft,
      initials: initials || 'AT',
    });
    setIsEditing(false);
  };

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#0B1026] text-white' : 'bg-[#F5F7FB] text-[#151A2D]'
      }`}
    >
      <main className="w-full py-10">
        <div className="max-w-6xl mx-auto px-6">
          {/* Top hero banner */}
          <div className="relative h-44 sm:h-52 rounded-3xl overflow-hidden bg-gradient-to-r from-[#070E2B] via-[#131942] to-[#3B2FA3] border border-white/10">
            <div className="absolute -end-16 -top-24 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
            <div className="absolute end-8 -bottom-32 w-72 h-72 rounded-full border border-white/10 pointer-events-none" />

            {/* Right-aligned brand lockup inside the banner */}
            <div className="absolute end-6 sm:end-12 top-1/2 -translate-y-1/2 flex items-center gap-3.5 text-white">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#625BF6] flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-[#625BF6]/40 shrink-0">
                N
              </div>
              <div className="leading-tight">
                <span className="block text-base sm:text-lg font-extrabold tracking-widest">
                  NEXORA
                </span>
                <span className="block text-[11px] text-slate-300 mt-0.5">
                  {isAr ? 'اصنع خطوتك القادمة.' : 'Shape what comes next.'}
                </span>
              </div>
            </div>
          </div>

          {/* Profile header row with clean spacing below banner */}
          <div className="relative z-10 px-2 sm:px-6 -mt-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="flex flex-col sm:flex-row sm:items-end gap-5">
              {/* Avatar square */}
              <div className="relative w-24 h-24 shrink-0">
                <div
                  className={`w-24 h-24 rounded-3xl border-4 flex items-center justify-center text-2xl font-extrabold shadow-md ${
                    isDark
                      ? 'bg-[#1D2554] border-[#0B1026] text-white'
                      : 'bg-[#DCE7FF] border-[#F5F7FB] text-[#0B1026]'
                  }`}
                >
                  {profile.initials}
                </div>
                <button
                  type="button"
                  onClick={openEditModal}
                  aria-label="Edit avatar"
                  className="absolute -bottom-1 -end-1 w-8 h-8 rounded-xl bg-[#625BF6] hover:bg-[#5149e5] text-white flex items-center justify-center shadow-md cursor-pointer transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Name, headline, and tags */}
              <div className="pt-2 sm:pt-12">
                <h1
                  className={`text-2xl font-extrabold tracking-tight leading-snug ${
                    isDark ? 'text-white' : 'text-[#0B1026]'
                  }`}
                >
                  {profile.name}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {profile.headline}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                      isDark
                        ? 'bg-[#111733] border-white/10 text-slate-300'
                        : 'bg-[#EEF2F7] border-slate-200/70 text-slate-600'
                    }`}
                  >
                    {profile.trackTag}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                      isDark
                        ? 'bg-[#111733] border-white/10 text-slate-300'
                        : 'bg-[#EEF2F7] border-slate-200/70 text-slate-600'
                    }`}
                  >
                    {profile.statusTag}
                  </span>
                </div>
              </div>
            </div>

            {/* Edit profile CTA */}
            <button
              type="button"
              onClick={openEditModal}
              className={`self-start sm:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                isDark
                  ? 'bg-[#111733] border-white/10 text-white hover:border-[#625BF6]'
                  : 'bg-white border-slate-200 text-[#0B1026] hover:border-[#625BF6]'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>{isAr ? 'تعديل الملف' : 'Edit profile'}</span>
            </button>
          </div>

          {/* Two-column metrics section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Career readiness card */}
            <section
              className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between ${
                isDark
                  ? 'bg-[#111733] border-white/10'
                  : 'bg-white border-slate-200/80'
              }`}
            >
              <h2
                className={`text-lg font-bold mb-6 ${
                  isDark ? 'text-white' : 'text-[#0B1026]'
                }`}
              >
                {isAr ? 'الجاهزية المهنية' : 'Career readiness'}
              </h2>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                  <svg className="w-32 h-32 -rotate-90" viewBox="0 0 110 110">
                    <circle
                      cx="55"
                      cy="55"
                      r={radius}
                      fill="none"
                      stroke={isDark ? '#1E274F' : '#E8ECF4'}
                      strokeWidth="10"
                    />
                    <circle
                      cx="55"
                      cy="55"
                      r={radius}
                      fill="none"
                      stroke="#625BF6"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <span
                    className={`absolute text-xl font-extrabold ${
                      isDark ? 'text-white' : 'text-[#0B1026]'
                    }`}
                  >
                    {readiness}%
                  </span>
                </div>

                <div className="text-center sm:text-start">
                  <h3
                    className={`text-xl font-extrabold mb-1.5 ${
                      isDark ? 'text-white' : 'text-[#0B1026]'
                    }`}
                  >
                    {isAr ? 'أساس قوي' : 'Strong foundation'}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {isAr
                      ? 'أكمل 3 مهارات إضافية للوصول إلى المستوى التالي.'
                      : 'Complete 3 more skills to reach the next level.'}
                  </p>
                </div>
              </div>
            </section>

            {/* Skills card */}
            <section
              className={`rounded-2xl border p-6 sm:p-7 ${
                isDark
                  ? 'bg-[#111733] border-white/10'
                  : 'bg-white border-slate-200/80'
              }`}
            >
              <h2
                className={`text-lg font-bold mb-6 ${
                  isDark ? 'text-white' : 'text-[#0B1026]'
                }`}
              >
                {isAr ? 'المهارات' : 'Skills'}
              </h2>

              <div className="space-y-5">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="grid grid-cols-12 items-center gap-3"
                  >
                    <span
                      className={`col-span-4 sm:col-span-3 text-xs font-semibold truncate ${
                        isDark ? 'text-slate-200' : 'text-[#0B1026]'
                      }`}
                    >
                      {skill.name}
                    </span>
                    <div
                      className={`col-span-6 sm:col-span-7 h-2 rounded-full overflow-hidden ${
                        isDark ? 'bg-white/10' : 'bg-[#EEF2F7]'
                      }`}
                    >
                      <div
                        className="h-full rounded-full bg-[#625BF6] transition-all duration-300"
                        style={{ width: `${skill.value}%` }}
                      />
                    </div>
                    <span className="col-span-2 text-xs font-bold text-end text-slate-500 dark:text-slate-300">
                      {skill.value}%
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Edit profile modal */}
      {isEditing && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1026]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsEditing(false)}
        >
          <div
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? 'bg-[#111733] border-white/10 text-white'
                : 'bg-white border-slate-200 text-[#0B1026]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold">
                {isAr ? 'تعديل الملف الشخصي' : 'Edit profile'}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${
                  isDark
                    ? 'bg-white/10 text-slate-300 hover:text-white'
                    : 'bg-[#F5F7FB] text-slate-500 hover:text-[#0B1026]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  {isAr ? 'الاسم الكامل' : 'Full name'}
                </label>
                <input
                  type="text"
                  required
                  value={draft.name}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#625BF6] ${
                    isDark
                      ? 'bg-[#0B1026] border-white/10 text-white'
                      : 'bg-white border-slate-200 text-[#0B1026]'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  {isAr ? 'نبذة مختصرة' : 'Headline'}
                </label>
                <input
                  type="text"
                  required
                  value={draft.headline}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, headline: e.target.value }))
                  }
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#625BF6] ${
                    isDark
                      ? 'bg-[#0B1026] border-white/10 text-white'
                      : 'bg-white border-slate-200 text-[#0B1026]'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#625BF6] hover:bg-[#5149e5] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isAr ? 'حفظ التغييرات' : 'Save changes'}
              </button>
            </form>
          </div>
        </div>
      )}

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}

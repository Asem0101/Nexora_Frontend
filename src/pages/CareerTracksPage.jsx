import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Code2, Sparkles, Lock, Briefcase, ChevronRight } from 'lucide-react';
import SiteFooter from '../components/SiteFooter';
import { usePreferences } from '../context/PreferencesContext';

export default function CareerTracksPage({ onSelectTrack, onNavigate }) {
  const { theme, lang } = usePreferences();
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  // Search query and selected difficulty filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('ALL');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Career tracks catalog shown on the Career Tracks page
  const allTracks = [
    {
      id: 'frontend-engineering',
      title: isAr ? 'هندسة الواجهات الأمامية' : 'Frontend Engineering',
      searchTitle: 'frontend engineering هندسة الواجهات الأمامية',
      levelKey: 'BEGINNER FRIENDLY',
      level: isAr ? 'مناسب للمبتدئين' : 'BEGINNER FRIENDLY',
      levelStyle: isDark
        ? 'bg-[#625BF6]/20 text-[#a5a0ff]'
        : 'bg-[#625BF6]/10 text-[#625BF6]',
      icon: Code2,
      iconBoxStyle: isDark
        ? 'bg-[#625BF6]/20 text-[#a5a0ff]'
        : 'bg-[#625BF6]/10 text-[#625BF6]',
      description: isAr
        ? 'ابنِ مهارات حديثة عبر خطة تعليمية منظمة ومرتبطة باحتياجات السوق.'
        : 'Build modern skills through a structured, industry-aligned learning path.',
      skills: ['JavaScript', 'React', 'TypeScript'],
      openRoles: isAr ? '12.4k وظيفة متاحة' : '12.4k open roles',
    },
    {
      id: 'data-science-ai',
      title: isAr ? 'علوم البيانات والذكاء الاصطناعي' : 'Data Science & AI',
      searchTitle: 'data science & ai علوم البيانات والذكاء الاصطناعي',
      levelKey: 'INTERMEDIATE',
      level: isAr ? 'متوسط' : 'INTERMEDIATE',
      levelStyle: isDark
        ? 'bg-[#1689E8]/20 text-[#6ab8ff]'
        : 'bg-[#1689E8]/10 text-[#1689E8]',
      icon: Sparkles,
      iconBoxStyle: isDark
        ? 'bg-[#1689E8]/20 text-[#6ab8ff]'
        : 'bg-[#1689E8]/10 text-[#1689E8]',
      description: isAr
        ? 'ابنِ مهارات حديثة عبر خطة تعليمية منظمة ومرتبطة باحتياجات السوق.'
        : 'Build modern skills through a structured, industry-aligned learning path.',
      skills: ['Python', 'TensorFlow', 'SQL'],
      openRoles: isAr ? '9.8k وظيفة متاحة' : '9.8k open roles',
    },
    {
      id: 'cybersecurity',
      title: isAr ? 'الأمن السيبراني' : 'Cybersecurity',
      searchTitle: 'cybersecurity الأمن السيبراني',
      levelKey: 'INTERMEDIATE',
      level: isAr ? 'متوسط' : 'INTERMEDIATE',
      levelStyle: isDark
        ? 'bg-[#17B58C]/20 text-[#4ce0b8]'
        : 'bg-[#17B58C]/10 text-[#17B58C]',
      icon: Lock,
      iconBoxStyle: isDark
        ? 'bg-[#17B58C]/20 text-[#4ce0b8]'
        : 'bg-[#17B58C]/10 text-[#17B58C]',
      description: isAr
        ? 'ابنِ مهارات حديثة عبر خطة تعليمية منظمة ومرتبطة باحتياجات السوق.'
        : 'Build modern skills through a structured, industry-aligned learning path.',
      skills: ['Networks', 'Linux', 'Cloud'],
      openRoles: isAr ? '8.2k وظيفة متاحة' : '8.2k open roles',
    },
  ];

  // Filter tracks by search term (title or skill) and difficulty level
  const filteredTracks = useMemo(() => {
    return allTracks.filter((track) => {
      const matchesLevel =
        selectedLevel === 'ALL' || track.levelKey === selectedLevel;

      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        track.searchTitle.toLowerCase().includes(query) ||
        track.skills.some((skill) => skill.toLowerCase().includes(query));

      return matchesLevel && matchesQuery;
    });
  }, [searchQuery, selectedLevel, isAr]);

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#0B1026] text-white' : 'bg-white text-[#0B1026]'
      }`}
    >
      <main className="w-full py-16">
        <div className="max-w-7xl mx-auto px-6">

          {/* Centered page header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="block text-[11px] font-bold tracking-widest text-[#625BF6] uppercase mb-3">
              {isAr ? 'استكشف مستقبلك' : 'EXPLORE YOUR FUTURE'}
            </span>
            <h1
              className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 ${
                isDark ? 'text-white' : 'text-[#0B1026]'
              }`}
            >
              {isAr
                ? 'مسارات مهنية مصممة للواقع العملي'
                : 'Career tracks built for the real world'}
            </h1>
            <p
              className={`text-sm sm:text-base ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {isAr
                ? 'قارن بين المسارات، وافهم المهارات المطلوبة، واختر وجهتك بثقة.'
                : 'Compare paths, understand the skills, and choose a direction with confidence.'}
            </p>
          </div>

          {/* Search bar and Filters trigger row */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex items-center gap-3">
              {/* Search input box */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isAr
                      ? 'ابحث في 24 مساراً مهنياً...'
                      : 'Search 24 career tracks...'
                  }
                  className={`w-full ps-11 pe-4 py-3 rounded-xl border text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#625BF6] transition-colors ${
                    isDark
                      ? 'bg-[#111733] border-white/10 text-white'
                      : 'bg-white border-slate-200 text-[#0B1026]'
                  }`}
                />
              </div>

              {/* Filters toggle button */}
              <button
                type="button"
                onClick={() => setIsFilterOpen((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                  isFilterOpen || selectedLevel !== 'ALL'
                    ? 'bg-[#625BF6]/10 border-[#625BF6] text-[#625BF6]'
                    : isDark
                      ? 'bg-[#111733] border-white/10 text-white hover:bg-[#182147]'
                      : 'bg-white border-slate-200 text-[#0B1026] hover:bg-slate-50'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{isAr ? 'الفلاتر' : 'Filters'}</span>
              </button>
            </div>

            {/* Expandable level filter pills */}
            {isFilterOpen && (
              <div
                className={`mt-3 p-4 rounded-xl border flex flex-wrap items-center gap-2 ${
                  isDark
                    ? 'bg-[#111733] border-white/10'
                    : 'bg-[#F5F7FB] border-slate-200/70'
                }`}
              >
                {[
                  {
                    label: isAr ? 'كل المستويات' : 'All levels',
                    value: 'ALL',
                  },
                  {
                    label: isAr ? 'مناسب للمبتدئين' : 'Beginner Friendly',
                    value: 'BEGINNER FRIENDLY',
                  },
                  {
                    label: isAr ? 'متوسط' : 'Intermediate',
                    value: 'INTERMEDIATE',
                  },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSelectedLevel(option.value)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedLevel === option.value
                        ? 'bg-[#625BF6] text-white'
                        : isDark
                          ? 'bg-[#0B1026] text-slate-300 border border-white/10 hover:text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0B1026]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Tracks cards grid */}
          {filteredTracks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTracks.map((track) => {
                const IconComponent = track.icon;
                return (
                  <article
                    key={track.id}
                    onClick={() => onSelectTrack && onSelectTrack(track)}
                    className={`group rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'bg-[#111733] border-white/10 hover:border-[#625BF6]/50 hover:shadow-lg hover:shadow-black/30'
                        : 'bg-white border-slate-200/80 hover:border-[#625BF6]/40 hover:shadow-lg hover:shadow-slate-200/50'
                    }`}
                  >
                    <div>
                      {/* Card header: icon and level badge */}
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center ${track.iconBoxStyle}`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>

                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${track.levelStyle}`}
                        >
                          {track.level}
                        </span>
                      </div>

                      {/* Track title and summary */}
                      <h2
                        className={`text-xl font-bold group-hover:text-[#625BF6] transition-colors mb-2.5 ${
                          isDark ? 'text-white' : 'text-[#0B1026]'
                        }`}
                      >
                        {track.title}
                      </h2>
                      <p
                        className={`text-sm leading-relaxed mb-5 ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {track.description}
                      </p>

                      {/* Skill tags */}
                      <div className="flex flex-wrap items-center gap-2 mb-6">
                        {track.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                              isDark
                                ? 'bg-[#0B1026] text-slate-300 border-white/10'
                                : 'bg-[#F5F7FB] text-slate-600 border-slate-200/60'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card footer: open roles and action arrow */}
                    <div
                      className={`pt-4 border-t flex items-center justify-between ${
                        isDark ? 'border-white/10' : 'border-slate-100'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 text-xs font-medium ${
                          isDark ? 'text-slate-400' : 'text-slate-400'
                        }`}
                      >
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{track.openRoles}</span>
                      </div>

                      <span
                        className={`w-8 h-8 rounded-lg group-hover:bg-[#625BF6] group-hover:text-white flex items-center justify-center transition-colors ${
                          isDark
                            ? 'bg-white/5 text-slate-300'
                            : 'bg-[#F5F7FB] text-slate-500'
                        }`}
                      >
                        <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div
              className={`text-center py-14 rounded-2xl border ${
                isDark
                  ? 'bg-[#111733] border-white/10'
                  : 'bg-[#F5F7FB] border-slate-200/70'
              }`}
            >
              <p
                className={`text-sm font-semibold mb-1 ${
                  isDark ? 'text-white' : 'text-[#0B1026]'
                }`}
              >
                {isAr
                  ? 'لا توجد مسارات مهنية مطابقة'
                  : 'No matching career tracks found'}
              </p>
              <p
                className={`text-xs ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {isAr
                  ? 'جرّب مسح البحث أو تغيير فلتر المستوى.'
                  : 'Try clearing your search or switching the difficulty filter.'}
              </p>
            </div>
          )}

        </div>
      </main>

      {/* Shared subpage footer */}
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}
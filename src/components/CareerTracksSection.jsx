import React from 'react';
import { Code2, Sparkles, Lock, Briefcase, ChevronRight } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

export default function CareerTracksSection({ onSelectTrack, onViewAllTracks }) {
  const { theme, lang } = usePreferences();
  const isDark = theme === 'dark';
  const isAr = lang === 'ar';

  // Career track cards displayed in the featured grid
  const tracks = [
    {
      id: 'frontend-engineering',
      title: isAr ? 'هندسة الواجهات الأمامية' : 'Frontend Engineering',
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

  return (
    <section
      className={`w-full py-20 transition-colors duration-200 ${
        isDark ? 'bg-[#0B1026] text-white' : 'bg-white text-[#0B1026]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header row with eyebrow, title, and "View all 24 tracks" action */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-bold tracking-widest text-[#625BF6] uppercase mb-2">
              {isAr ? 'استكشف المسارات' : 'EXPLORE TRACKS'}
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-[#0B1026]'
              }`}
            >
              {isAr ? 'مسارات مهنية تستحق البناء' : 'Careers worth building'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllTracks}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#625BF6] hover:text-[#5149e5] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>{isAr ? 'عرض كل الـ 24 مساراً' : 'View all 24 tracks'}</span>
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>

        {/* Three-column career track cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track) => {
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
                  {/* Card top row: icon badge and difficulty/level badge */}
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

                  {/* Track title and description */}
                  <h3
                    className={`text-xl font-bold group-hover:text-[#625BF6] transition-colors mb-2.5 ${
                      isDark ? 'text-white' : 'text-[#0B1026]'
                    }`}
                  >
                    {track.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {track.description}
                  </p>

                  {/* Skill tag pills */}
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

                {/* Card footer: open roles count and arrow button */}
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

      </div>
    </section>
  );
}
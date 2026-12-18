import React from 'react';
import { usePreferences } from '../context/PreferencesContext';

export default function SiteFooter({ onNavigate }) {
  const { lang } = usePreferences();
  const isAr = lang === 'ar';

  const footerLinks = [
    {
      label: isAr ? 'المسارات المهنية' : 'Career tracks',
      target: 'career-tracks',
    },
    {
      label: isAr ? 'الفرص' : 'Opportunities',
      target: 'opportunities',
    },
    {
      label: isAr ? 'المصادر' : 'Resources',
      target: 'roadmap',
    },
    {
      label: isAr ? 'عن نيكسورا' : 'About Nexora',
      target: 'discover',
    },
  ];

  return (
    <footer className="w-full bg-[#0B1026] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Top row: Brand on one side, links on the other with clear spacing */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex flex-col items-start gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('discover')}
              className="flex items-center gap-2.5 text-start cursor-pointer"
            >
              <span className="w-8 h-8 rounded-xl bg-[#625BF6] text-white font-extrabold text-base flex items-center justify-center shadow-md shadow-[#625BF6]/30 shrink-0">
                N
              </span>
              <div className="leading-none">
                <span className="block text-sm font-extrabold tracking-wide text-white">
                  NEXORA
                </span>
                <span className="block text-[9px] font-semibold tracking-wider uppercase text-slate-400 mt-0.5">
                  LEARN. GROW. LEAD.
                </span>
              </div>
            </button>
            <p className="text-xs text-slate-400">
              {isAr
                ? 'وجّه تعلّمك. ابنِ مستقبلك.'
                : 'Navigate your learning. Build your future.'}
            </p>
          </div>

          {/* Navigation links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => onNavigate && onNavigate(link.target)}
                className="text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            {isAr
              ? '© 2025 نيكسورا. صُنع لطلاب طموحين.'
              : '© 2025 Nexora. Built for ambitious students.'}
          </p>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { usePreferences } from '../context/PreferencesContext';

export default function SiteFooter({ onNavigate }) {
  const { lang } = usePreferences();
  const isAr = lang === 'ar';

  // Footer navigation items mapped to app views where available
  const footerLinks = [
    {
      label: isAr ? 'المسارات المهنية' : 'Career tracks',
      target: 'career-tracks',
    },
    {
      label: isAr ? 'الفرص' : 'Opportunities',
      target: null,
    },
    {
      label: isAr ? 'المصادر' : 'Resources',
      target: null,
    },
    {
      label: isAr ? 'عن نيكسورا' : 'About Nexora',
      target: 'discover',
    },
  ];

  const handleLinkClick = (e, target) => {
    e.preventDefault();
    if (target && onNavigate) {
      onNavigate(target);
    }
  };

  return (
    <div className="w-full bg-[#0B1026] text-slate-400 border-t border-white/10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Top row: Tagline on the left, brand mark and navigation links on the right */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-white/10">
          <p className="text-sm text-slate-400">
            {isAr
              ? 'وجّه تعلمك. وابنِ مستقبلك.'
              : 'Navigate your learning. Build your future.'}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('discover')}
              className="flex items-center gap-2.5 text-start group cursor-pointer"
            >
              <span className="w-7 h-7 rounded-lg bg-[#625BF6] text-white font-extrabold text-sm flex items-center justify-center shadow-sm shadow-[#625BF6]/30">
                N
              </span>
              <span className="text-sm font-extrabold tracking-wide text-white group-hover:text-slate-200 transition-colors">
                NEXORA
              </span>
            </button>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
              {footerLinks.map((item, idx) => (
                <a
                  key={`${item.label}-${idx}`}
                  href={`#footer-link-${idx}`}
                  onClick={(e) => handleLinkClick(e, item.target)}
                  className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom row: Copyright notice */}
        <div className="pt-6 text-xs text-slate-500">
          {isAr
            ? '© 2025 Nexora. صُممت للطلاب الطموحين.'
            : '© 2025 Nexora. Built for ambitious students.'}
        </div>
      </div>
    </div>
  );
}
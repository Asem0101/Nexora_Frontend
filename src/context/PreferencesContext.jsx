import React, { createContext, useContext, useEffect, useState } from 'react';

const PreferencesContext = createContext(null);

// Central translation dictionary for shared UI and the three main pages
const translations = {
  en: {
    nav: {
      discover: 'Discover',
      careerTracks: 'Career Tracks',
      roadmaps: 'Roadmaps',
      careerPaths: 'Career Paths',
      opportunities: 'Opportunities',
      myProfile: 'My Profile',
      signIn: 'Sign in',
      getStarted: 'Get started',
      langSwitchLabel: 'AR',
    },
    hero: {
      eyebrow: 'YOUR CAREER, WITH CLARITY',
      titleLine1: 'Find the path that',
      titleHighlight: 'fits your potential.',
      subtitle:
        'Explore career tracks, master in-demand skills, and turn your university years into a confident professional future.',
      exploreCta: 'Explore career tracks',
      howItWorksCta: 'How it works',
      progressBadge: '+18%',
      progressSub: 'Learning progress',
      forLabel: 'CAREER INTELLIGENCE FOR',
      audiences: ['Students', 'Universities', 'Graduates', 'Future leaders'],
    },
    tracksSection: {
      eyebrow: 'EXPLORE TRACKS',
      title: 'Careers worth building',
      viewAll: 'View all 24 tracks',
      openRolesSuffix: 'open roles',
      trackDesc: 'Build modern skills through a structured, industry-aligned learning path.',
    },
    tracksPage: {
      eyebrow: 'EXPLORE YOUR FUTURE',
      title: 'Career tracks built for the real world',
      subtitle: 'Compare paths, understand the skills, and choose a direction with confidence.',
      searchPlaceholder: 'Search 24 career tracks...',
      filters: 'Filters',
      allLevels: 'All levels',
    },
    roadmapPage: {
      eyebrow: 'YOUR LEARNING PLAN',
      title: 'Frontend Engineering Roadmap',
      subtitle: 'A structured path from fundamentals to your first professional role.',
      overallProgress: 'Overall progress',
      stageSummarySuffix: 'Master the core concepts through focused lessons, hands-on practice, and a portfolio project.',
    },
    footer: {
      eyebrow: 'HOW NEXORA WORKS',
      titleLine1: 'From unsure to',
      titleLine2: 'unstoppable.',
      subtitle: 'We turn career uncertainty into a clear, actionable plan personalized for your goals.',
      tagline: 'Navigate your learning. Build your future.',
      copyright: '© 2025 Nexora. Built for ambitious students.',
    },
  },
  ar: {
    nav: {
      discover: 'استكشف',
      careerTracks: 'المسارات المهنية',
      roadmaps: 'خطط التعلم',
      careerPaths: 'المسارات الوظيفية',
      opportunities: 'الفرص',
      myProfile: 'ملفي الشخصي',
      signIn: 'تسجيل الدخول',
      getStarted: 'ابدأ الآن',
      langSwitchLabel: 'EN',
    },
    hero: {
      eyebrow: 'مستقبلك المهني بوضوح',
      titleLine1: 'اختر المسار الذي',
      titleHighlight: 'يناسب قدراتك.',
      subtitle:
        'استكشف المسارات المهنية، وأتقن المهارات المطلوبة في السوق، وحوّل سنوات دراستك الجامعية إلى مستقبل مهني واثق.',
      exploreCta: 'استكشف المسارات',
      howItWorksCta: 'كيف تعمل المنصة',
      progressBadge: '+18%',
      progressSub: 'تقدم التعلم',
      forLabel: 'ذكاء مهني مخصص لـ',
      audiences: ['الطلاب', 'الجامعات', 'الخريجين', 'قادة المستقبل'],
    },
    tracksSection: {
      eyebrow: 'استكشف المسارات',
      title: 'مسارات مهنية تستحق البناء',
      viewAll: 'عرض كل الـ 24 مساراً',
      openRolesSuffix: 'وظيفة متاحة',
      trackDesc: 'ابنِ مهارات حديثة عبر خطة تعليمية منظمة ومرتبطة باحتياجات السوق.',
    },
    tracksPage: {
      eyebrow: 'استكشف مستقبلك',
      title: 'مسارات مهنية مصممة للواقع العملي',
      subtitle: 'قارن بين المسارات، وافهم المهارات المطلوبة، واختر وجهتك بثقة.',
      searchPlaceholder: 'ابحث في 24 مساراً مهنياً...',
      filters: 'الفلاتر',
      allLevels: 'كل المستويات',
    },
    roadmapPage: {
      eyebrow: 'خطة التعلم الخاصة بك',
      title: 'خارطة طريق هندسة الواجهات الأمامية',
      subtitle: 'مسار منظم من الأساسيات وحتى أول دور احترافي لك.',
      overallProgress: 'التقدم الكلي',
      stageSummarySuffix: 'أتقن المفاهيم الأساسية عبر دروس مركزة وتطبيق عملي ومشروع ملف أعمال.',
    },
    footer: {
      eyebrow: 'كيف تعمل نيكسورا',
      titleLine1: 'من التردد إلى',
      titleLine2: 'الانطلاق بثبات.',
      subtitle: 'نحوّل عدم اليقين المهني إلى خطة واضحة وقابلة للتنفيذ مصممة لأهدافك.',
      tagline: 'وجّه تعلمك. وابنِ مستقبلك.',
      copyright: '© 2025 Nexora. صُممت للطلاب الطموحين.',
    },
  },
};

export function PreferencesProvider({ children }) {
  // Default to dark theme and English matching the primary Nexora screens
  const [theme, setTheme] = useState(() => localStorage.getItem('nexora_theme') || 'dark');
  const [lang, setLang] = useState(() => localStorage.getItem('nexora_lang') || 'en');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('nexora_theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('nexora_lang', lang);
  }, [lang]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const value = {
    theme,
    setTheme,
    toggleTheme,
    lang,
    setLang,
    toggleLang,
    isRtl: lang === 'ar',
    t: translations[lang] || translations.en,
  };

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used inside PreferencesProvider');
  }
  return ctx;
}
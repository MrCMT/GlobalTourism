import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    google?: { translate?: { TranslateElement: new (options: Record<string, unknown>, id: string) => unknown } };
    googleTranslateElementInit?: () => void;
  }
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'sw', label: 'Kiswahili' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
  { code: 'zh-CN', label: '中文' },
];

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const location = useLocation();
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('africa-spectacle-language') || 'en'; } catch { return 'en'; }
  });

  useEffect(() => {
    const initialise = () => {
      if (window.google?.translate?.TranslateElement && !document.querySelector('.goog-te-combo')) {
        new window.google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'en,sw,fr,ar,zh-CN', autoDisplay: false, layout: 0 }, 'google_translate_element');
      }
    };
    window.googleTranslateElementInit = initialise;
    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.head.appendChild(script);
    } else initialise();
    return () => { window.googleTranslateElementInit = undefined; };
  }, []);

  useEffect(() => {
    if (language === 'en') return;
    const translatedCookie = document.cookie.split(';').some(item => item.trim().startsWith('googtrans=') && item.includes(`/${language}`));
    if (!translatedCookie) return;
    const routeKey = 'africa-spectacle-translated-route';
    try {
      if (sessionStorage.getItem(routeKey) !== location.pathname) {
        sessionStorage.setItem(routeKey, location.pathname);
        window.location.reload();
      }
    } catch { /* if storage is blocked, keep SPA navigation usable */ }
  }, [language, location.pathname]);

  const changeLanguage = (next: string) => {
    setLanguage(next);
    try { localStorage.setItem('africa-spectacle-language', next); } catch { /* optional */ }
    const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
    if (combo) {
      combo.value = next;
      combo.dispatchEvent(new Event('change'));
    }
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <>
      <div id="google_translate_element" className="sr-only" aria-hidden="true" />
      <label className="flex items-center gap-2">
        <span className="sr-only">Select language</span>
        {!compact && <span className="text-[9px] uppercase tracking-[0.15em] text-sand-200/55">Language</span>}
        <select aria-label="Select website language" value={language} onChange={event => changeLanguage(event.target.value)} className="max-w-[118px] cursor-pointer border border-white/15 bg-[#111810] px-2.5 py-2 text-[11px] text-sand-50 outline-none focus:border-gold-300">
          {LANGUAGES.map(item => <option key={item.code} value={item.code}>{item.label}</option>)}
        </select>
      </label>
    </>
  );
}

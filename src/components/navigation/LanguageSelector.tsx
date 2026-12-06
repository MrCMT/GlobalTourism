import { useEffect, useState } from 'react';
import { Globe2 } from 'lucide-react';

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
  { code: 'it', label: 'Italiano' },
  { code: 'pt', label: 'Português' },
  { code: 'es', label: 'Español' },
  { code: 'ar', label: 'العربية' },
  { code: 'zh-CN', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'de', label: 'Deutsch' },
  { code: 'nl', label: 'Nederlands' },
  { code: 'ru', label: 'Русский' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'ur', label: 'اردو' },
  { code: 'fa', label: 'فارسی' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'ms', label: 'Bahasa Melayu' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'th', label: 'ไทย' },
  { code: 'pl', label: 'Polski' },
  { code: 'el', label: 'Ελληνικά' },
  { code: 'he', label: 'עברית' },
];

const COUNTRY_LANGUAGE: Record<string, string> = {
  KE: 'sw', TZ: 'sw', UG: 'sw',
  FR: 'fr', BE: 'fr', SN: 'fr', CI: 'fr', CD: 'fr', CM: 'fr', MG: 'fr',
  IT: 'it', PT: 'pt', BR: 'pt', ES: 'es', MX: 'es', AR: 'es', CO: 'es',
  SA: 'ar', AE: 'ar', EG: 'ar', MA: 'ar', DZ: 'ar', TN: 'ar', JO: 'ar',
  CN: 'zh-CN', TW: 'zh-CN', HK: 'zh-CN', JP: 'ja', KR: 'ko',
  DE: 'de', AT: 'de', CH: 'de', NL: 'nl', RU: 'ru', IN: 'hi', BD: 'bn',
  PK: 'ur', IR: 'fa', TR: 'tr', ID: 'id', MY: 'ms', VN: 'vi', TH: 'th',
  PL: 'pl', GR: 'el', IL: 'he',
};

const RTL_LANGUAGES = new Set(['ar', 'ur', 'fa', 'he']);
const GOOGLE_LANGUAGES = LANGUAGES.map(item => item.code).join(',');

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('africa-spectacle-language') || 'en'; } catch { return 'en'; }
  });

  useEffect(() => {
    let cancelled = false;
    const manualChoice = (() => {
      try { const mode = localStorage.getItem('africa-spectacle-language-mode'); return mode === 'manual' || (!mode && !!localStorage.getItem('africa-spectacle-language')); }
      catch { return false; }
    })();

    if (!manualChoice) {
      fetch('https://ipapi.co/json/', { headers: { Accept: 'application/json' } })
        .then(response => response.ok ? response.json() : Promise.reject(new Error('Location lookup unavailable')))
        .then(data => {
          if (cancelled) return;
          const suggested = COUNTRY_LANGUAGE[String(data.country_code || '').toUpperCase()] || 'en';
          setLanguage(suggested);
          try { localStorage.setItem('africa-spectacle-language', suggested); localStorage.setItem('africa-spectacle-language-mode', 'auto'); } catch { /* optional preference */ }
          document.documentElement.lang = suggested;
          document.documentElement.dir = RTL_LANGUAGES.has(suggested) ? 'rtl' : 'ltr';
          if (suggested !== 'en') applyGoogleLanguage(suggested);
        })
        .catch(() => { /* Keep English when country lookup is unavailable or blocked. */ });
    }

    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const initialise = () => {
      if (window.google?.translate?.TranslateElement && !document.querySelector('.goog-te-combo')) {
        new window.google.translate.TranslateElement(
          { pageLanguage: 'en', includedLanguages: GOOGLE_LANGUAGES, autoDisplay: false, layout: 0 },
          'google_translate_element'
        );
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

  const changeLanguage = (next: string) => {
    setLanguage(next);
    try {
      localStorage.setItem('africa-spectacle-language', next);
      localStorage.setItem('africa-spectacle-language-mode', 'manual');
    } catch { /* optional preference */ }
    applyGoogleLanguage(next);
    document.documentElement.lang = next;
    document.documentElement.dir = RTL_LANGUAGES.has(next) ? 'rtl' : 'ltr';
  };

  return (
    <>
      <div id="google_translate_element" className="sr-only" aria-hidden="true" />
      <label className={`inline-flex items-center ${compact ? 'gap-1' : 'gap-2'}`}>
        <Globe2 className="h-4 w-4 shrink-0 text-[#f1d58c]" aria-hidden="true" />
        <span className="sr-only">Choose page language</span>
        <select
          aria-label="Choose page language"
          title="Translate this page"
          value={language}
          onChange={event => changeLanguage(event.target.value)}
          className="max-w-[92px] cursor-pointer border border-white/20 bg-[#111810] px-1.5 py-1.5 text-[9px] text-sand-50 outline-none transition hover:border-gold-300 focus:border-gold-300 sm:max-w-[116px] sm:px-2 sm:text-[10px]"
        >
          {LANGUAGES.map(item => <option key={item.code} value={item.code}>{item.label}</option>)}
        </select>
      </label>
    </>
  );
}

function applyGoogleLanguage(language: string) {
  const apply = () => {
    const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
    if (combo) {
      combo.value = language;
      combo.dispatchEvent(new Event('change'));
    }
  };
  apply();
  window.setTimeout(apply, 900);
}

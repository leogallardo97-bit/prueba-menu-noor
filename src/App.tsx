import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HeaderBar } from './components/HeaderBar';
import { LanguageGate } from './components/LanguageGate';
import { MenuSelector } from './components/MenuSelector';
import { TastingJourney } from './components/TastingJourney';
import { UI_STRINGS, type Lang } from './data/i18n';
import { TASTING_MENUS, type MenuId } from './data/menus';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('noor-lang');
    return saved === 'en' || saved === 'fr' ? saved : 'es';
  });
  const [step, setStep] = useState<'language' | 'menus' | 'journey'>('language');
  const [selectedMenuId, setSelectedMenuId] = useState<MenuId>('al-andalus');
  const [theme, setTheme] = useState<'luz' | 'sala'>('luz');

  useEffect(() => {
    localStorage.setItem('noor-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const activeMenu =
    TASTING_MENUS.find((m) => m.id === selectedMenuId) ?? TASTING_MENUS[0];
  const t = UI_STRINGS[lang];

  const handleSelectLanguage = (chosen: Lang) => {
    setLang(chosen);
    setStep('menus');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMenu = (menuId: MenuId) => {
    setSelectedMenuId(menuId);
    setStep('journey');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (step === 'journey') {
      setStep('menus');
    } else if (step === 'menus') {
      setStep('language');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <HeaderBar
        lang={lang}
        onChangeLang={setLang}
        step={step}
        onBack={handleBack}
        backLabel={step === 'journey' ? t.backToMenus : t.backToLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'luz' ? 'sala' : 'luz'))}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {step === 'language' && (
            <motion.div
              key="step-language"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <LanguageGate currentLang={lang} onSelectLanguage={handleSelectLanguage} />
            </motion.div>
          )}

          {step === 'menus' && (
            <motion.div
              key="step-menus"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <MenuSelector lang={lang} onSelectMenu={handleSelectMenu} />
            </motion.div>
          )}

          {step === 'journey' && (
            <motion.div
              key={`step-journey-${activeMenu.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <TastingJourney lang={lang} menu={activeMenu} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer
        className="border-t px-6 py-6 text-center text-[11px] tracking-[0.1em]"
        style={{
          borderColor: 'var(--noor-border)',
          color: 'var(--noor-muted)',
        }}
      >
        {t.footerNote}
      </footer>
    </div>
  );
}

import { motion } from 'framer-motion';
import { UI_STRINGS, type Lang } from '../data/i18n';

interface LanguageGateProps {
  currentLang: Lang;
  onSelectLanguage: (lang: Lang) => void;
}

const LANGUAGES: Array<{ code: Lang; label: string; nativeHint: string }> = [
  { code: 'es', label: 'Español', nativeHint: 'Acceder al menú degustación' },
  { code: 'en', label: 'English', nativeHint: 'Enter the tasting menu' },
  { code: 'fr', label: 'Français', nativeHint: 'Accéder au menu dégustation' },
];

export function LanguageGate({ currentLang, onSelectLanguage }: LanguageGateProps) {
  const t = UI_STRINGS[currentLang];

  return (
    <section className="noor-lattice-bg relative flex min-h-[calc(100vh-58px)] flex-col items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-xl border px-7 py-12 text-center sm:px-14 sm:py-16"
        style={{
          backgroundColor: 'var(--noor-bg)',
          borderColor: 'var(--noor-border)',
        }}
      >
        <p
          className="text-[11px] uppercase tracking-[0.3em]"
          style={{ color: 'var(--noor-primary)' }}
        >
          {t.seasonTag}
        </p>

        <h1
          className="font-editorial mt-5 text-5xl font-normal tracking-[0.26em] sm:text-6xl"
          style={{ color: 'var(--noor-text)' }}
        >
          NOOR
        </h1>

        <p
          className="font-editorial mt-2 text-2xl italic sm:text-3xl"
          style={{ color: 'var(--noor-primary)' }}
        >
          {t.seasonTitle}
        </p>

        <div
          className="mx-auto my-7 h-px w-16"
          style={{ backgroundColor: 'var(--noor-primary)' }}
        />

        <p
          className="mx-auto max-w-md text-sm leading-relaxed font-light"
          style={{ color: 'var(--noor-muted)' }}
        >
          {t.seasonSubtitle}
        </p>

        <p
          className="mt-9 text-[11px] uppercase tracking-[0.24em]"
          style={{ color: 'var(--noor-secondary)' }}
        >
          {t.selectLanguage}
        </p>

        <div className="mx-auto mt-5 flex max-w-xs flex-col gap-3">
          {LANGUAGES.map((item, idx) => (
            <motion.button
              key={item.code}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + idx * 0.08, duration: 0.45 }}
              onClick={() => onSelectLanguage(item.code)}
              className="noor-btn group flex cursor-pointer items-center justify-between px-6 py-4 text-left"
            >
              <span className="font-normal tracking-[0.22em]">{item.label}</span>
              <span className="text-[10px] tracking-[0.08em] normal-case opacity-65 group-hover:opacity-100">
                {item.code.toUpperCase()} →
              </span>
            </motion.button>
          ))}
        </div>

        <p
          className="mt-10 text-[11px] tracking-[0.14em]"
          style={{ color: 'var(--noor-muted)' }}
        >
          {t.enterHint}
        </p>
      </motion.div>
    </section>
  );
}

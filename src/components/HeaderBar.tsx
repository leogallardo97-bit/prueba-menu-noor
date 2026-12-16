import { Sun, Moon, ChevronLeft } from 'lucide-react';
import { UI_STRINGS, type Lang } from '../data/i18n';

interface HeaderBarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  step: 'language' | 'menus' | 'journey';
  onBack?: () => void;
  backLabel?: string;
  theme: 'luz' | 'sala';
  onToggleTheme: () => void;
}

export function HeaderBar({
  lang,
  onChangeLang,
  step,
  onBack,
  backLabel,
  theme,
  onToggleTheme,
}: HeaderBarProps) {
  const t = UI_STRINGS[lang];

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor:
          theme === 'luz' ? 'rgba(255, 255, 255, 0.92)' : 'rgba(17, 16, 15, 0.92)',
        borderColor: 'var(--noor-border)',
      }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
        <div className="flex items-center gap-4">
          {step !== 'language' && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs uppercase tracking-[0.18em] transition-opacity hover:opacity-70"
              style={{ color: 'var(--noor-primary)' }}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{backLabel}</span>
            </button>
          )}
          <span
            className="font-editorial text-xl tracking-[0.26em] sm:text-2xl"
            style={{ color: 'var(--noor-text)' }}
          >
            NOOR
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          {/* Selector rápido de idioma ES / EN / FR */}
          <nav aria-label="Idioma" className="flex items-center gap-1.5 text-[11px] tracking-[0.16em]">
            {(['es', 'en', 'fr'] as Lang[]).map((code, idx) => (
              <span key={code} className="inline-flex items-center">
                <button
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className="cursor-pointer px-1 py-0.5 uppercase transition-colors"
                  style={{
                    color: lang === code ? 'var(--noor-primary)' : 'var(--noor-muted)',
                    fontWeight: lang === code ? 700 : 400,
                    borderBottom:
                      lang === code ? '1px solid var(--noor-primary)' : '1px solid transparent',
                  }}
                >
                  {code}
                </button>
                {idx < 2 && (
                  <span className="ml-1.5 opacity-30" style={{ color: 'var(--noor-muted)' }}>
                    /
                  </span>
                )}
              </span>
            ))}
          </nav>

          {/* Conmutador Luz / Sala */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] transition-colors"
            style={{
              borderColor: 'var(--noor-border)',
              color: 'var(--noor-muted)',
              borderRadius: '1px',
            }}
            title={theme === 'luz' ? t.themeSala : t.themeLight}
          >
            {theme === 'luz' ? (
              <>
                <Moon className="h-3 w-3" />
                <span className="hidden sm:inline">{t.themeSala}</span>
              </>
            ) : (
              <>
                <Sun className="h-3 w-3" />
                <span className="hidden sm:inline">{t.themeLight}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

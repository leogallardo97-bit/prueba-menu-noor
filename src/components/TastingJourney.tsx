import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  List,
  Compass,
  Sparkles,
} from 'lucide-react';
import { UI_STRINGS, type Lang } from '../data/i18n';
import type { TastingMenu } from '../data/menus';
import { CENTURIES, COURSES, PETITS_FOURS, type CourseItem } from '../data/courses';

interface TastingJourneyProps {
  lang: Lang;
  menu: TastingMenu;
}

export function TastingJourney({ lang, menu }: TastingJourneyProps) {
  const t = UI_STRINGS[lang];
  const [viewMode, setViewMode] = useState<'immersive' | 'index'>('immersive');
  const [activeIndex, setActiveIndex] = useState(0);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [openPetitId, setOpenPetitId] = useState<string | null>(PETITS_FOURS[0].id);

  const courses: CourseItem[] = menu.courseIds
    .map((id) => COURSES[id])
    .filter((c): c is CourseItem => Boolean(c));

  const currentCourse = courses[activeIndex] ?? courses[0];
  const coveredCenturies = new Set(courses.map((c) => c.century));

  useEffect(() => {
    setActiveIndex(0);
    setSourcesOpen(false);
  }, [menu.id]);

  useEffect(() => {
    setSourcesOpen(false);
  }, [activeIndex]);

  useEffect(() => {
    if (viewMode !== 'immersive') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => Math.min(prev + 1, courses.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, courses.length]);

  const formatNum = (n: number) => String(n + 1).padStart(2, '0');
  const totalFormatted = String(courses.length).padStart(2, '0');

  return (
    <section className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12">
      {/* Cabecera del menú seleccionado + selector de modo */}
      <div className="flex flex-col justify-between gap-5 border-b pb-6 sm:flex-row sm:items-end" style={{ borderColor: 'var(--noor-border)' }}>
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em]" style={{ color: 'var(--noor-primary)' }}>
            {menu.tierLabel[lang]} · {menu.centuriesSpan}
          </p>
          <h2 className="font-editorial mt-1.5 text-4xl font-normal tracking-[0.04em]" style={{ color: 'var(--noor-text)' }}>
            {menu.name}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('immersive')}
            className="inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors"
            style={{
              borderColor: viewMode === 'immersive' ? 'var(--noor-primary)' : 'var(--noor-border)',
              backgroundColor: viewMode === 'immersive' ? 'var(--noor-primary)' : 'transparent',
              color: viewMode === 'immersive' ? 'var(--noor-bg)' : 'var(--noor-muted)',
              borderRadius: '1px',
            }}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{t.modeImmersive}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('index')}
            className="inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors"
            style={{
              borderColor: viewMode === 'index' ? 'var(--noor-primary)' : 'var(--noor-border)',
              backgroundColor: viewMode === 'index' ? 'var(--noor-primary)' : 'transparent',
              color: viewMode === 'index' ? 'var(--noor-bg)' : 'var(--noor-muted)',
              borderRadius: '1px',
            }}
          >
            <List className="h-3.5 w-3.5" />
            <span>{t.modeIndex}</span>
          </button>
        </div>
      </div>

      {/* Línea de tiempo histórica interactiva (Siglos X → XIX) */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--noor-muted)' }}>
          <span>{t.timelineLabel}</span>
          {viewMode === 'immersive' && (
            <span style={{ color: 'var(--noor-primary)' }}>
              {t.courseCounter} {formatNum(activeIndex)} / {totalFormatted}
            </span>
          )}
        </div>
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
          {CENTURIES.map((century) => {
            const isActive = viewMode === 'immersive' && currentCourse.century === century;
            const isCovered = coveredCenturies.has(century);
            const firstMatchIndex = courses.findIndex((c) => c.century === century);

            return (
              <button
                key={century}
                type="button"
                disabled={!isCovered}
                onClick={() => {
                  if (firstMatchIndex >= 0) {
                    setActiveIndex(firstMatchIndex);
                    setViewMode('immersive');
                  }
                }}
                className="flex min-w-[44px] flex-1 flex-col items-center justify-center border py-2 text-xs transition-all"
                style={{
                  borderColor: isActive ? 'var(--noor-primary)' : 'var(--noor-border)',
                  backgroundColor: isActive
                    ? 'var(--noor-primary)'
                    : isCovered
                      ? 'var(--noor-surface)'
                      : 'transparent',
                  color: isActive
                    ? 'var(--noor-bg)'
                    : isCovered
                      ? 'var(--noor-text)'
                      : 'var(--noor-muted)',
                  opacity: isCovered ? 1 : 0.35,
                  cursor: isCovered ? 'pointer' : 'default',
                  borderRadius: '1px',
                }}
              >
                <span className="font-editorial text-sm tracking-[0.08em]">{century}</span>
                <span
                  className="mt-0.5 h-1 w-1 rounded-full"
                  style={{
                    backgroundColor: isActive
                      ? 'var(--noor-bg)'
                      : isCovered
                        ? 'var(--noor-primary)'
                        : 'transparent',
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* MODO 1: RECORRIDO INMERSIVO PASE A PASE */}
      {viewMode === 'immersive' ? (
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={`${menu.id}-${currentCourse.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="border p-6 sm:p-10"
              style={{
                backgroundColor: 'var(--noor-surface)',
                borderColor: 'var(--noor-border)',
              }}
            >
              {/* Metadatos superiores del pase */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]"
                    style={{
                      borderColor: 'var(--noor-primary)',
                      color: 'var(--noor-primary)',
                    }}
                  >
                    {t.categoryLabels[currentCourse.category]} · {formatNum(activeIndex)}
                  </span>
                  <span
                    className="text-[11px] uppercase tracking-[0.16em]"
                    style={{ color: 'var(--noor-secondary)' }}
                  >
                    {currentCourse.eraLabel[lang]}
                  </span>
                </div>
                <span
                  className="font-editorial text-3xl leading-none opacity-45"
                  style={{ color: 'var(--noor-primary)' }}
                >
                  S. {currentCourse.century}
                </span>
              </div>

              {/* Título e ingredientes */}
              <h3
                className="font-editorial mt-6 text-3xl leading-tight font-normal sm:text-4xl"
                style={{ color: 'var(--noor-text)' }}
              >
                {currentCourse.title[lang]}
              </h3>

              <p
                className="mt-3 border-l-2 pl-4 text-sm italic font-light"
                style={{
                  borderColor: 'var(--noor-primary)',
                  color: 'var(--noor-muted)',
                }}
              >
                {currentCourse.ingredients[lang]}
              </p>

              {/* Relato histórico didáctico */}
              <div className="mt-7">
                <p
                  className="mb-3 text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: 'var(--noor-primary)' }}
                >
                  {t.historicalContext}
                </p>
                <div className="space-y-3.5 text-[15px] leading-relaxed font-light" style={{ color: 'var(--noor-text)' }}>
                  {currentCourse.narrative[lang].map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Cita clásica destacada (al-Maqqarī, Cervantes, Colón) */}
              {currentCourse.quote && (
                <blockquote
                  className="mt-7 border-y px-5 py-5"
                  style={{
                    borderColor: 'var(--noor-border)',
                    backgroundColor: 'var(--noor-bg)',
                  }}
                >
                  <p
                    className="font-editorial text-xl leading-relaxed italic sm:text-2xl"
                    style={{ color: 'var(--noor-text)' }}
                  >
                    {currentCourse.quote.text[lang]}
                  </p>
                  <footer
                    className="mt-2.5 text-[11px] uppercase tracking-[0.16em]"
                    style={{ color: 'var(--noor-primary)' }}
                  >
                    — {currentCourse.quote.author[lang]}
                  </footer>
                </blockquote>
              )}

              {/* Tabla comparativa (Menestra S. XIV) */}
              {currentCourse.comparativeTable && (
                <div className="mt-7 overflow-x-auto">
                  <p
                    className="mb-3 text-[10px] uppercase tracking-[0.22em]"
                    style={{ color: 'var(--noor-primary)' }}
                  >
                    {t.comparativeTitle}
                  </p>
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-y" style={{ borderColor: 'var(--noor-text)' }}>
                        <th className="py-2.5 pr-4 font-normal uppercase tracking-[0.14em]" style={{ color: 'var(--noor-primary)' }}>
                          {t.colElement}
                        </th>
                        <th className="px-4 py-2.5 font-normal uppercase tracking-[0.14em]" style={{ color: 'var(--noor-primary)' }}>
                          {t.colAndalus}
                        </th>
                        <th className="py-2.5 pl-4 font-normal uppercase tracking-[0.14em]" style={{ color: 'var(--noor-primary)' }}>
                          {t.colToday}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentCourse.comparativeTable.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="border-b"
                          style={{ borderColor: 'var(--noor-border)' }}
                        >
                          <td className="py-3 pr-4 font-medium align-top" style={{ color: 'var(--noor-text)' }}>
                            {row.element[lang]}
                          </td>
                          <td className="px-4 py-3 font-light align-top" style={{ color: 'var(--noor-muted)' }}>
                            {row.andalus[lang]}
                          </td>
                          <td className="py-3 pl-4 font-light align-top" style={{ color: 'var(--noor-muted)' }}>
                            {row.today[lang]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Acordeón de Respaldo Documental y Bibliografía */}
              <div className="mt-8 border-t pt-5" style={{ borderColor: 'var(--noor-border)' }}>
                <button
                  type="button"
                  onClick={() => setSourcesOpen((prev) => !prev)}
                  className="flex w-full cursor-pointer items-center justify-between text-left text-xs uppercase tracking-[0.18em] transition-opacity hover:opacity-75"
                  style={{ color: 'var(--noor-secondary)' }}
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--noor-primary)' }} />
                    {t.sourcesLabel} ({currentCourse.references.length})
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${sourcesOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {sourcesOpen && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 space-y-2.5 overflow-hidden text-xs leading-relaxed font-light"
                      style={{ color: 'var(--noor-muted)' }}
                    >
                      {currentCourse.references.map((ref, idx) => (
                        <li key={idx} className="flex items-start justify-between gap-3">
                          <span>{ref.citation}</span>
                          {ref.url && (
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 underline underline-offset-4 hover:opacity-75"
                              style={{ color: 'var(--noor-primary)' }}
                            >
                              <span>DOI</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Controles de navegación Anterior / Siguiente + barra de progreso */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="noor-btn inline-flex cursor-pointer items-center gap-2 px-5 py-3 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{t.previous}</span>
            </button>

            <div className="hidden flex-1 items-center justify-center gap-1.5 sm:flex">
              {courses.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`${t.courseCounter} ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className="h-1.5 cursor-pointer transition-all"
                  style={{
                    width: idx === activeIndex ? '26px' : '8px',
                    backgroundColor:
                      idx === activeIndex ? 'var(--noor-primary)' : 'var(--noor-border)',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              disabled={activeIndex === courses.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(courses.length - 1, i + 1))}
              className="noor-btn-solid inline-flex cursor-pointer items-center gap-2 px-5 py-3 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <span>{t.next}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* MODO 2: CARTA COMPLETA (ÍNDICE RÁPIDO DE LOS 9 / 12 / 16 PASES) */
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {courses.map((course, idx) => (
            <button
              key={course.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setViewMode('immersive');
              }}
              className="group flex cursor-pointer flex-col justify-between border p-5 text-left transition-colors hover:border-[var(--noor-primary)]"
              style={{
                backgroundColor: 'var(--noor-surface)',
                borderColor: idx === activeIndex ? 'var(--noor-primary)' : 'var(--noor-border)',
              }}
            >
              <div>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                  <span style={{ color: 'var(--noor-primary)' }}>
                    {formatNum(idx)} · {t.categoryLabels[course.category]}
                  </span>
                  <span style={{ color: 'var(--noor-secondary)' }}>S. {course.century}</span>
                </div>
                <h4
                  className="font-editorial mt-2 text-2xl font-normal group-hover:underline"
                  style={{ color: 'var(--noor-text)' }}
                >
                  {course.title[lang]}
                </h4>
                <p
                  className="mt-1.5 line-clamp-2 text-xs font-light"
                  style={{ color: 'var(--noor-muted)' }}
                >
                  {course.ingredients[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* BLOQUE FINAL: PETITS FOURS HISTÓRICOS (5 BOCADOS) */}
      <div className="mt-16 border-t pt-10" style={{ borderColor: 'var(--noor-border)' }}>
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em]" style={{ color: 'var(--noor-primary)' }}>
          <Sparkles className="h-3.5 w-3.5" />
          <span>{t.petitsSectionTitle}</span>
        </div>
        <p className="mt-2 max-w-2xl text-sm font-light" style={{ color: 'var(--noor-muted)' }}>
          {t.petitsSectionSubtitle}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-5">
          {PETITS_FOURS.map((petit) => {
            const isOpen = openPetitId === petit.id;
            return (
              <button
                key={petit.id}
                type="button"
                onClick={() => setOpenPetitId(petit.id)}
                className="cursor-pointer border p-4 text-left transition-colors"
                style={{
                  borderColor: isOpen ? 'var(--noor-primary)' : 'var(--noor-border)',
                  backgroundColor: isOpen ? 'var(--noor-surface-alt)' : 'var(--noor-surface)',
                }}
              >
                <span className="text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--noor-primary)' }}>
                  S. {petit.century}
                </span>
                <p className="font-editorial mt-1.5 text-lg leading-snug" style={{ color: 'var(--noor-text)' }}>
                  {petit.title[lang]}
                </p>
              </button>
            );
          })}
        </div>

        {openPetitId && (() => {
          const activePetit = PETITS_FOURS.find((p) => p.id === openPetitId);
          if (!activePetit) return null;
          return (
            <motion.div
              key={activePetit.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 border p-6"
              style={{
                borderColor: 'var(--noor-border)',
                backgroundColor: 'var(--noor-surface)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-editorial text-2xl" style={{ color: 'var(--noor-text)' }}>
                  {activePetit.title[lang]}
                </h4>
                <span className="text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--noor-primary)' }}>
                  {activePetit.eraLabel[lang]}
                </span>
              </div>
              <p className="mt-1.5 text-xs italic" style={{ color: 'var(--noor-muted)' }}>
                {activePetit.ingredients[lang]}
              </p>
              <div className="mt-4 space-y-2 text-sm leading-relaxed font-light" style={{ color: 'var(--noor-text)' }}>
                {activePetit.narrative[lang].map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {activePetit.references.length > 0 && (
                <div className="mt-4 border-t pt-3 text-[11px]" style={{ borderColor: 'var(--noor-border)', color: 'var(--noor-muted)' }}>
                  {activePetit.references.map((r, i) => (
                    <span key={i} className="mr-4 inline-block">
                      {r.citation}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })()}
      </div>
    </section>
  );
}

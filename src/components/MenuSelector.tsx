import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { UI_STRINGS, type Lang } from '../data/i18n';
import { TASTING_MENUS, type MenuId } from '../data/menus';
import { COURSES } from '../data/courses';

interface MenuSelectorProps {
  lang: Lang;
  onSelectMenu: (menuId: MenuId) => void;
}

export function MenuSelector({ lang, onSelectMenu }: MenuSelectorProps) {
  const t = UI_STRINGS[lang];

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p
          className="text-[11px] uppercase tracking-[0.28em]"
          style={{ color: 'var(--noor-primary)' }}
        >
          {t.chooseMenuKicker}
        </p>
        <h2
          className="font-editorial mt-3 text-4xl font-normal sm:text-5xl"
          style={{ color: 'var(--noor-text)' }}
        >
          {t.chooseMenuTitle}
        </h2>
        <div
          className="mx-auto my-5 h-px w-14"
          style={{ backgroundColor: 'var(--noor-primary)' }}
        />
        <p className="text-sm leading-relaxed font-light" style={{ color: 'var(--noor-muted)' }}>
          {t.chooseMenuSubtitle}
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {TASTING_MENUS.map((menu, idx) => {
          const previewTitles = menu.courseIds
            .slice(0, 4)
            .map((id) => COURSES[id]?.title[lang])
            .filter(Boolean);

          return (
            <motion.article
              key={menu.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.1, duration: 0.5 }}
              onClick={() => onSelectMenu(menu.id)}
              className="group flex cursor-pointer flex-col justify-between border p-7 transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--noor-surface)',
                borderColor: 'var(--noor-border)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: 'var(--noor-primary)' }}
                  >
                    {menu.tierLabel[lang]}
                  </span>
                  <span
                    className="text-[10px] tracking-[0.15em]"
                    style={{ color: 'var(--noor-secondary)' }}
                  >
                    {menu.centuriesSpan}
                  </span>
                </div>

                <h3
                  className="font-editorial mt-4 text-3xl font-normal tracking-[0.06em]"
                  style={{ color: 'var(--noor-text)' }}
                >
                  {menu.name}
                </h3>

                <p
                  className="font-editorial mt-1 text-base italic"
                  style={{ color: 'var(--noor-primary)' }}
                >
                  {menu.tagline[lang]}
                </p>

                <div
                  className="my-5 h-px w-10 transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: 'var(--noor-primary)' }}
                />

                <p
                  className="text-xs leading-relaxed font-light"
                  style={{ color: 'var(--noor-muted)' }}
                >
                  {menu.description[lang]}
                </p>

                {/* Muestra breve de pases */}
                <ul className="mt-5 space-y-1.5 border-t pt-4 text-[11px]" style={{ borderColor: 'var(--noor-border)', color: 'var(--noor-muted)' }}>
                  {previewTitles.map((pt, i) => (
                    <li key={i} className="truncate">
                      <span className="mr-2 font-editorial text-xs" style={{ color: 'var(--noor-primary)' }}>
                        0{i + 1}
                      </span>
                      {pt}
                    </li>
                  ))}
                  <li className="pt-1 italic opacity-80">
                    … {menu.courseIds.length} {t.coursesLabel} ({t.petitsIncluded})
                  </li>
                </ul>
              </div>

              <div className="mt-7">
                <span className="noor-btn inline-flex w-full items-center justify-center gap-2 px-4 py-3">
                  <span>{t.exploreMenu}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

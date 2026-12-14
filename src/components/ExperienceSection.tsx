import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EXPERIENCE_FILTERS,
  EXPERIENCE_ITEMS,
  SITE,
  type ExperienceCategory,
} from '../data/portfolioData';
import { SCROLL_EASE, SCROLL_REVEAL_VIEWPORT } from '../hooks/usePortfolioMotion';
import { PictureSlot } from './PictureSlot';

interface ExperienceSectionProps {
  onOpenPhoto: (index: number) => void;
}

export function ExperienceSection({ onOpenPhoto }: ExperienceSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ExperienceCategory>('all');

  const visibleItems = EXPERIENCE_ITEMS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const experiencePhotos = SITE.photos.slice(7, 11); // Photos 08–11

  return (
    <section
      id="work"
      className="bg-charcoal text-ivory py-[clamp(64px,10vw,130px)] scroll-mt-[60px]"
    >
      <div className="max-w-[1180px] mx-auto px-5">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_REVEAL_VIEWPORT}
          transition={{ duration: 0.55, ease: SCROLL_EASE }}
          className="font-display font-bold tracking-wider uppercase text-sm text-gold-bright mb-3"
        >
          02 / Selected experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_REVEAL_VIEWPORT}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="font-display font-extrabold heading-condensed uppercase text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] text-balance"
        >
          Selected experience
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_REVEAL_VIEWPORT}
          transition={{ duration: 0.6, delay: 0.08, ease: SCROLL_EASE }}
          className="flex flex-wrap gap-2 mt-9 mb-6"
          role="group"
          aria-label="Filter experience"
        >
          {EXPERIENCE_FILTERS.map((filter) => {
            const pressed = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActiveFilter(filter.id)}
                className={`font-body font-semibold text-[0.9rem] px-[18px] py-[9px] rounded-full border cursor-pointer transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  pressed
                    ? 'bg-gold border-gold text-obsidian'
                    : 'bg-transparent border-gold/40 text-sand hover:border-gold-bright hover:text-ivory'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </motion.div>

        <motion.ul
          layout
          className="list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={SCROLL_REVEAL_VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.04, 0.25),
                  ease: SCROLL_EASE,
                }}
                className="group border border-gold/30 bg-obsidian/70 p-[22px] flex flex-col justify-between gap-7 min-h-[170px] transition-colors duration-250 hover:bg-gold hover:border-gold hover:text-obsidian"
              >
                <small className="font-semibold text-[0.8rem] uppercase tracking-wider text-gold-bright group-hover:text-obsidian/80 transition-colors">
                  {item.label}
                </small>
                <strong className="font-display font-bold text-[1.4rem] leading-[1.15]">
                  {item.title}
                </strong>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Experience Documentary Photography (Photos 08–11) */}
        <div className="mt-14 pt-10 border-t border-gold/20">
          <p className="font-display font-bold tracking-wider uppercase text-xs text-gold-bright mb-5">
            Stage, Commercial & Creative Fashion Imagery
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {experiencePhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_REVEAL_VIEWPORT}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: SCROLL_EASE,
                }}
              >
                <PictureSlot
                  photo={photo}
                  variant="dark"
                  aspectClass="aspect-[3/4]"
                  onOpen={onOpenPhoto}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

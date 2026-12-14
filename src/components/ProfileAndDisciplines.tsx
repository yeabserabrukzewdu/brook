import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { DISCIPLINES, SITE } from '../data/portfolioData';
import { SCROLL_EASE, SCROLL_REVEAL_VIEWPORT } from '../hooks/usePortfolioMotion';
import { PictureSlot } from './PictureSlot';

interface ProfileAndDisciplinesProps {
  onOpenPhoto: (index: number) => void;
}

export function ProfileAndDisciplines({
  onOpenPhoto,
}: ProfileAndDisciplinesProps) {
  const quoteSectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: quoteProgress } = useScroll({
    target: quoteSectionRef,
    offset: ['start end', 'center center'],
  });
  const quoteScale = useTransform(quoteProgress, [0, 1], [0.95, 1]);
  const quoteY = useTransform(quoteProgress, [0, 1], [32, 0]);

  const profilePhotos = SITE.photos.slice(0, 2); // Photos 01, 02
  const quotePhoto = SITE.photos[2]; // Photo 03

  return (
    <>
      <section
        id="profile"
        className="bg-ivory text-obsidian py-[clamp(64px,10vw,130px)] scroll-mt-[60px]"
      >
        <div className="max-w-[1180px] mx-auto px-5">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            className="font-display font-bold tracking-wider uppercase text-sm text-gold-deep mb-3"
          >
            01 / Artist profile
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="font-display font-extrabold heading-condensed uppercase text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] text-balance"
          >
            More than steps
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-10">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_REVEAL_VIEWPORT}
              transition={{ duration: 0.7, delay: 0.08, ease: SCROLL_EASE }}
              className="space-y-[18px]"
            >
              <p className="text-[1.3rem] leading-[1.5]">
                Brook BK is an Ethiopian dancer, choreographer, performer,
                entertainer and digital content creator.
              </p>
              <p className="text-taupe">
                His connection to dance began in childhood, when music at family
                gatherings and on television naturally drew him to move, express
                and perform.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_REVEAL_VIEWPORT}
              transition={{ duration: 0.7, delay: 0.18, ease: SCROLL_EASE }}
              className="space-y-[18px]"
            >
              <p>
                His artistic identity is built around personal style, energy and
                expressive performance. He wants movement, emotion and character
                to work together on stage or screen, creating performances that
                feel memorable and authentic.
              </p>
              <p className="text-taupe">
                His approach combines musicality, expressive movement, stage
                presence and individuality, in performances that communicate a
                feeling, tell a story and connect with an audience.
              </p>
            </motion.div>
          </div>

          {/* Profile Editorial Portraits (Photos 01 & 02) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12">
            {profilePhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_REVEAL_VIEWPORT}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: SCROLL_EASE,
                }}
              >
                <PictureSlot
                  photo={photo}
                  variant="light"
                  aspectClass="aspect-[4/5]"
                  onOpen={onOpenPhoto}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={quoteSectionRef}
        className="relative bg-obsidian text-ivory py-[clamp(64px,10vw,130px)] scroll-mt-[60px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-6 border border-gold/25"
        />
        <motion.div
          style={{ scale: quoteScale, y: quoteY }}
          className="relative max-w-[1180px] mx-auto px-7 sm:px-9 grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-10 items-center"
        >
          <div>
            <blockquote className="font-display font-extrabold uppercase text-[clamp(1.75rem,4.3vw,3.4rem)] leading-[1.08] text-balance">
              “I want people to recognize my own style and the energy I bring.
              For me, dance is not only movement; it is also emotion, identity
              and the way I communicate.”
            </blockquote>
            <cite className="block mt-6 not-italic font-semibold text-gold-bright tracking-wide uppercase text-sm">
              Brook BK
            </cite>
          </div>

          {/* Quote Feature Portrait (Photo 03) */}
          {quotePhoto && (
            <PictureSlot
              photo={quotePhoto}
              variant="dark"
              aspectClass="aspect-[3/4]"
              onOpen={onOpenPhoto}
            />
          )}
        </motion.div>
      </section>

      <section className="bg-ivory text-obsidian py-[clamp(64px,10vw,130px)] scroll-mt-[60px]">
        <div className="max-w-[1180px] mx-auto px-5">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            className="font-display font-bold tracking-wider uppercase text-sm text-gold-deep mb-3"
          >
            Core disciplines
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="font-display font-extrabold heading-condensed uppercase text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] text-balance"
          >
            What he does
          </motion.h2>

          <div className="mt-11 border-t border-obsidian/25 bg-paper">
            {DISCIPLINES.map((item, idx) => {
              const rowPhoto = SITE.photos[item.photoIndex]; // Photos 04–07
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={SCROLL_REVEAL_VIEWPORT}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: SCROLL_EASE,
                  }}
                  className="group discipline-row grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_180px] gap-5 items-center py-6 px-5 border-b border-obsidian/25 relative isolate transition-colors duration-300 before:content-[''] before:absolute before:inset-0 before:bg-obsidian before:-z-10 before:scale-y-0 before:origin-bottom before:transition-transform before:duration-350 before:ease-[cubic-bezier(0.7,0,0.2,1)] hover:before:scale-y-100 hover:text-ivory"
                >
                  <h3 className="discipline-title font-display font-bold uppercase leading-[1.05] text-[clamp(1.6rem,4vw,3rem)] group-hover:text-gold-bright">
                    {item.title}
                  </h3>
                  <p className="text-taupe group-hover:text-sand transition-colors duration-300">
                    {item.description}
                  </p>
                  {rowPhoto && (
                    <div className="w-full md:w-[180px]">
                      <PictureSlot
                        photo={rowPhoto}
                        variant="light"
                        aspectClass="aspect-[4/3]"
                        compact
                        onOpen={onOpenPhoto}
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

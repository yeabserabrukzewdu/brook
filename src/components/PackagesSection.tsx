import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Crown, X } from 'lucide-react';
import {
  CONTENT_PACKAGES,
  RATE_CARD_POSTER_URL,
  SOCIAL_STATS,
  type ContentPackage,
} from '../data/portfolioData';
import { SCROLL_EASE, SCROLL_REVEAL_VIEWPORT } from '../hooks/usePortfolioMotion';

interface PackagesSectionProps {
  selectedPackage: ContentPackage | null;
  onSelectPackage: (pkg: ContentPackage) => void;
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function PackagesSection({
  selectedPackage,
  onSelectPackage,
}: PackagesSectionProps) {
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    if (!posterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [posterOpen]);

  const handleChoose = (pkg: ContentPackage) => {
    onSelectPackage(pkg);
    const bookSection = document.getElementById('book');
    bookSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="packages"
        className="relative bg-charcoal text-ivory py-[clamp(64px,10vw,130px)] scroll-mt-[60px]"
      >
        <div className="max-w-[1180px] mx-auto px-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_REVEAL_VIEWPORT}
                transition={{ duration: 0.55, ease: SCROLL_EASE }}
                className="font-display font-bold tracking-wider uppercase text-sm text-gold-bright mb-3"
              >
                06 / Content packages
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 42 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_REVEAL_VIEWPORT}
                transition={{ duration: 0.75, ease: SCROLL_EASE }}
                className="font-display font-extrabold heading-condensed uppercase text-[clamp(2.8rem,8.5vw,6.2rem)] leading-[0.9] text-balance"
              >
                Rate card &amp; packages
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_REVEAL_VIEWPORT}
                transition={{ duration: 0.6, delay: 0.08, ease: SCROLL_EASE }}
                className="text-[1.15rem] leading-[1.5] mt-5 text-sand max-w-[52ch]"
              >
                Let’s turn your vision into powerful content. Choose a single platform feature or bundle both for maximum reach.
              </motion.p>
            </div>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_REVEAL_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.12, ease: SCROLL_EASE }}
              onClick={() => setPosterOpen(true)}
              className="self-start lg:self-end inline-flex items-center gap-2 font-body font-semibold text-[0.9rem] px-5 py-2.5 rounded-full border border-gold/60 bg-transparent text-gold-bright cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold hover:border-gold hover:text-obsidian whitespace-nowrap shrink-0"
            >
              <span>View Rate Card</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>

          {/* Social Reach Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.12, ease: SCROLL_EASE }}
            className="mt-10 py-5 border-y border-gold/25 flex flex-wrap items-center justify-between gap-6"
          >
            <div className="flex flex-wrap items-center gap-8 sm:gap-12">
              {SOCIAL_STATS.map((stat) => (
                <div key={stat.id} className="flex items-center gap-3.5">
                  <span className="w-10 h-10 border border-gold/40 bg-obsidian flex items-center justify-center text-gold-bright shrink-0">
                    {stat.id === 'tiktok' ? (
                      <TikTokIcon className="w-5 h-5" />
                    ) : (
                      <InstagramIcon className="w-5 h-5" />
                    )}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-sand">
                      {stat.platform}
                    </p>
                    <p className="font-display font-bold text-xl text-ivory tabular-nums leading-tight">
                      {stat.followers}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs sm:text-sm font-medium tracking-wide text-sand/90">
              <span>Creative Content</span>
              <span className="mx-2.5 text-gold" aria-hidden="true">
                ·
              </span>
              <span>Dance Vibes</span>
              <span className="mx-2.5 text-gold" aria-hidden="true">
                ·
              </span>
              <span>Positive Energy</span>
            </p>
          </motion.div>

          {/* 3-Column Pricing Packages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10 items-stretch">
            {CONTENT_PACKAGES.map((pkg, idx) => {
              const isSelected = selectedPackage?.id === pkg.id;
              const isFeatured = Boolean(pkg.featured);

              return (
                <motion.article
                  key={pkg.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_REVEAL_VIEWPORT}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.09,
                    ease: SCROLL_EASE,
                  }}
                  className={`relative flex flex-col justify-between p-7 sm:p-8 border transition-transform duration-300 hover:-translate-y-1.5 ${
                    isFeatured
                      ? 'bg-obsidian border-gold-bright'
                      : 'bg-obsidian/80 border-gold/30 hover:border-gold'
                  } ${isSelected ? 'ring-2 ring-gold-bright ring-offset-2 ring-offset-charcoal' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="flex items-center gap-2">
                        {pkg.platforms.map((platform) => (
                          <span
                            key={platform}
                            className={`w-10 h-10 flex items-center justify-center border ${
                              isFeatured
                                ? 'border-gold-bright/60 bg-gold/15 text-gold-bright'
                                : 'border-gold/35 bg-charcoal text-gold-bright'
                            }`}
                          >
                            {platform === 'tiktok' ? (
                              <TikTokIcon className="w-5 h-5" />
                            ) : (
                              <InstagramIcon className="w-5 h-5" />
                            )}
                          </span>
                        ))}
                      </div>

                      {isFeatured && (
                        <Crown
                          className="w-6 h-6 text-gold-bright shrink-0"
                          aria-label="Featured package"
                        />
                      )}
                    </div>

                    <div className="min-h-[1.25rem] mb-1.5">
                      {pkg.highlight ? (
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-bright">
                          {pkg.highlight}
                        </p>
                      ) : (
                        <p className="text-xs font-semibold uppercase tracking-wider text-sand/75">
                          Single Platform
                        </p>
                      )}
                    </div>

                    <h3 className="font-display font-bold uppercase text-2xl sm:text-[1.75rem] leading-[1.1] text-ivory">
                      {pkg.name}
                    </h3>

                    <div className="mt-5 mb-7 py-3.5 px-4 bg-gold text-obsidian flex items-baseline justify-between gap-2">
                      <span className="font-display font-black text-3xl sm:text-[2.1rem] leading-none tabular-nums">
                        {pkg.price}
                      </span>
                      <span className="font-display font-bold text-sm uppercase tracking-wider">
                        {pkg.currency}
                      </span>
                    </div>

                    <ul className="list-none space-y-3.5">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-[0.98rem] text-ivory/95"
                        >
                          <Check
                            className="w-5 h-5 text-gold-bright shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoose(pkg)}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 font-body font-semibold text-[0.95rem] py-3.5 px-5 rounded-full border-2 cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0 ${
                      isFeatured || isSelected
                        ? 'bg-gold border-gold text-obsidian hover:bg-gold-bright hover:border-gold-bright'
                        : 'bg-transparent border-gold/60 text-gold-bright hover:bg-gold hover:border-gold hover:text-obsidian'
                    }`}
                  >
                    <span>
                      {isSelected ? 'Selected — Go to Booking' : 'Let’s Work Together'}
                    </span>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {posterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Brook BK content packages rate card poster"
          onClick={() => setPosterOpen(false)}
          className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[560px] w-full max-h-[90vh] bg-obsidian border border-gold/60 overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setPosterOpen(false)}
              aria-label="Close rate card poster"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/60 bg-obsidian/85 text-ivory cursor-pointer hover:bg-gold hover:text-obsidian transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <img
              src={RATE_CARD_POSTER_URL}
              alt="Brook BK content packages poster showing TikTok Video 80,000 ETB, Instagram Video 50,000 ETB, and Both Platforms 100,000 ETB"
              className="w-full h-auto max-h-[90vh] object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}

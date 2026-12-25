import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, SITE, type ContentPackage } from '../data/portfolioData';
import { SCROLL_EASE, SCROLL_REVEAL_VIEWPORT } from '../hooks/usePortfolioMotion';

interface ContactEntry {
  label: string;
  value: string;
  url?: string;
}

interface ServicesAndContactProps {
  selectedPackage: ContentPackage | null;
  onClearPackage: () => void;
}

export function ServicesAndContact({
  selectedPackage,
  onClearPackage,
}: ServicesAndContactProps) {
  const [openServiceIndex, setOpenServiceIndex] = useState<number | null>(0);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const contacts: ContactEntry[] = [
    {
      label: 'Instagram',
      value: SITE.instagram.handle,
      url: SITE.instagram.url,
    },
    { label: 'TikTok', value: SITE.tiktok.handle, url: SITE.tiktok.url },
    { label: 'YouTube', value: SITE.youtube.handle, url: SITE.youtube.url },
    { label: 'Email', value: SITE.email },
    { label: 'Phone', value: SITE.phone },
  ];

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      window.setTimeout(() => {
        setCopiedLabel((prev) => (prev === label ? null : prev));
      }, 2000);
    } catch {
      // Fallback ignored if clipboard permissions unavailable
    }
  };

  return (
    <>
      <section
        id="services"
        className="bg-gold text-obsidian py-[clamp(64px,10vw,130px)] scroll-mt-[60px]"
      >
        <div className="max-w-[1180px] mx-auto px-5">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            className="font-display font-bold tracking-wider uppercase text-sm text-obsidian/80 mb-3"
          >
            05 / Services & opportunities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="font-display font-extrabold heading-condensed uppercase text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] text-balance"
          >
            Work with Brook
          </motion.h2>

          <div className="mt-10 border-t border-obsidian/40">
            {SERVICES.map((service, idx) => {
              const isOpen = openServiceIndex === idx;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_REVEAL_VIEWPORT}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: SCROLL_EASE,
                  }}
                  className="border-b border-obsidian/40"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenServiceIndex(isOpen ? null : idx)}
                    className="w-full text-left bg-transparent border-0 cursor-pointer flex justify-between items-center gap-4 py-6 font-display font-extrabold heading-condensed-80 uppercase leading-[1.05] text-[clamp(1.5rem,4.5vw,3rem)] text-obsidian"
                  >
                    <span>{service.title}</span>
                    <span
                      aria-hidden="true"
                      className={`text-[1.5em] leading-none transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: SCROLL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-[26px] text-[1.2rem]">
                          {service.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="book"
        className="relative bg-obsidian text-ivory py-[clamp(64px,10vw,130px)] scroll-mt-[60px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-6 border border-gold/25"
        />
        <div className="relative max-w-[1180px] mx-auto px-7 sm:px-9">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            className="font-display font-bold tracking-wider uppercase text-sm text-gold-bright mb-3"
          >
            Booking & contact
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="font-display font-extrabold heading-condensed uppercase text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] text-balance"
          >
            Let’s make it move
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.08, ease: SCROLL_EASE }}
            className="text-[1.3rem] leading-[1.5] mt-5 text-sand"
          >
            Booking Brook BK, based in Ethiopia.
          </motion.p>

          <AnimatePresence initial={false}>
            {selectedPackage && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: SCROLL_EASE }}
                className="mt-8 p-5 sm:p-6 border border-gold bg-charcoal/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-bright">
                    Selected Package
                  </p>
                  <p className="font-display font-bold text-xl sm:text-2xl text-ivory mt-1">
                    {selectedPackage.name}{' '}
                    <span className="text-gold-bright tabular-nums">
                      — {selectedPackage.price} {selectedPackage.currency}
                    </span>
                  </p>
                  <p className="text-sm text-sand mt-1">
                    {selectedPackage.features.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy(
                        'package-inquiry',
                        `Hi Brook BK, I would like to book the ${selectedPackage.name} package (${selectedPackage.price} ${selectedPackage.currency}): ${selectedPackage.features.join(', ')}.`
                      )
                    }
                    className="inline-flex items-center justify-center font-body font-semibold text-[0.85rem] px-4 py-2 rounded-full border border-gold bg-gold text-obsidian cursor-pointer transition-colors hover:bg-gold-bright hover:border-gold-bright whitespace-nowrap shrink-0"
                  >
                    {copiedLabel === 'package-inquiry'
                      ? 'Inquiry Copied'
                      : 'Copy Inquiry'}
                  </button>
                  <button
                    type="button"
                    onClick={onClearPackage}
                    className="inline-flex items-center justify-center font-body font-semibold text-[0.85rem] px-4 py-2 rounded-full border border-gold/50 bg-transparent text-sand cursor-pointer transition-colors hover:border-gold hover:text-ivory whitespace-nowrap shrink-0"
                  >
                    Clear
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-11">
            {contacts.map((entry, idx) => (
              <motion.div
                key={entry.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_REVEAL_VIEWPORT}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: SCROLL_EASE,
                }}
                className="border-t border-gold/45 pt-3.5 min-w-0"
              >
                <dt className="text-[0.8rem] font-semibold uppercase tracking-wider text-gold-bright">
                  {entry.label}
                </dt>
                <dd className="font-display font-bold text-[1.35rem] break-words mt-1.5 mb-2.5 text-ivory">
                  {entry.value || 'Coming soon'}
                </dd>

                {entry.value && entry.url ? (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body font-semibold text-[0.85rem] px-4 py-[7px] rounded-full border border-gold text-gold-bright no-underline transition-all duration-200 hover:-translate-y-[3px] hover:-rotate-[1.5deg] hover:bg-gold hover:text-obsidian"
                  >
                    Open
                  </a>
                ) : entry.value ? (
                  <button
                    type="button"
                    onClick={() => void handleCopy(entry.label, entry.value)}
                    className="inline-flex items-center gap-2 font-body font-semibold text-[0.85rem] px-4 py-[7px] rounded-full border border-gold bg-transparent text-gold-bright cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:-rotate-[1.5deg] hover:bg-gold hover:text-obsidian"
                  >
                    {copiedLabel === entry.label ? 'Copied' : 'Copy'}
                  </button>
                ) : null}
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      <footer className="bg-obsidian text-sand border-t border-gold/25">
        <div className="max-w-[1180px] mx-auto px-5 py-7 flex flex-wrap gap-3 justify-between text-[0.9rem]">
          <span>Brook BK / Artist Portfolio 2026</span>
          <a
            href="#top"
            className="no-underline text-gold-bright hover:underline"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}

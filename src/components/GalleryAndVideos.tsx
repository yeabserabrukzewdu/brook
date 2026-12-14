import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ExternalLink, Film, Image as ImageIcon, Play, X } from 'lucide-react';
import { SITE, VIDEO_CHANNELS, type TikTokSlideItem } from '../data/portfolioData';
import { SCROLL_EASE, SCROLL_REVEAL_VIEWPORT } from '../hooks/usePortfolioMotion';
import { PictureSlot } from './PictureSlot';

interface GalleryAndVideosProps {
  reducedMotion: boolean;
  onOpenPhoto: (index: number) => void;
}

function TikTokSlideCard({
  slide,
  index,
  total,
  onSelect,
}: {
  slide: TikTokSlideItem;
  index: number;
  total: number;
  onSelect: (index: number) => void;
}) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const hasThumb = Boolean(slide.thumbnailUrl) && !thumbFailed;

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SCROLL_REVEAL_VIEWPORT}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: SCROLL_EASE,
      }}
      onClick={() => onSelect(index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(index);
        }
      }}
      aria-label={`Play TikTok video: ${slide.title}`}
      className="flex-[0_0_min(76%,310px)] min-w-0 aspect-[9/16] snap-start relative overflow-hidden bg-charcoal border border-gold/35 flex flex-col justify-between cursor-pointer group hover:border-gold-bright transition-colors"
    >
      {/* Thumbnail Picture Placeholder or Real Thumbnail */}
      {hasThumb ? (
        <img
          src={slide.thumbnailUrl}
          alt={`${slide.title} — ${slide.caption}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setThumbFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(212,176,106,0.2),transparent_55%),linear-gradient(155deg,#1d1d24_0%,#111114_100%)] flex flex-col items-center justify-center px-5 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-dashed border-gold/20"
          />
          <div className="w-12 h-12 rounded-full border border-gold/40 bg-obsidian/70 flex items-center justify-center text-gold-bright mb-2.5">
            <ImageIcon className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-bright/90">
            TikTok Thumbnail
          </span>
          <span className="text-[10px] uppercase tracking-wider text-sand/70 mt-1">
            9:16 Picture Placeholder
          </span>
        </div>
      )}

      {/* Contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-obsidian/65 via-transparent to-obsidian/95"
      />

      {/* Top row: TikTok slide badge + duration */}
      <div className="relative z-[1] flex items-center justify-between gap-2 p-4 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 text-gold-bright uppercase tracking-wider tabular-nums">
          <Film className="w-3.5 h-3.5" aria-hidden="true" />
          TikTok {String(index + 1).padStart(2, '0')} /{' '}
          {String(total).padStart(2, '0')}
        </span>
        <span className="text-sand tabular-nums">{slide.duration}</span>
      </div>

      {/* Center Play Affordance */}
      <div className="relative z-[1] flex items-center justify-center my-auto">
        <span className="w-14 h-14 rounded-full bg-gold/95 text-obsidian flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold-bright shadow-lg">
          <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
        </span>
      </div>

      {/* Bottom Title & Caption */}
      <div className="relative z-[1] p-5 pt-8">
        <h3 className="font-display font-bold uppercase leading-[1.08] text-xl text-ivory">
          {slide.title}
        </h3>
        <p className="text-xs text-sand mt-1">{slide.caption}</p>
      </div>
    </motion.article>
  );
}

export function GalleryAndVideos({
  reducedMotion,
  onOpenPhoto,
}: GalleryAndVideosProps) {
  const slideSectionRef = useRef<HTMLElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [selectedSlide, setSelectedSlide] = useState<number | null>(null);
  const [modalThumbFailed, setModalThumbFailed] = useState(false);

  const { scrollYProgress: slideScroll } = useScroll({
    target: slideSectionRef,
    offset: ['start end', 'end start'],
  });
  const stripParallaxX = useTransform(
    slideScroll,
    [0, 1],
    reducedMotion ? [0, 0] : [36, -36]
  );

  const scrollStrip = (direction: -1 | 1) => {
    stripRef.current?.scrollBy({
      left: direction * 326,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  useEffect(() => {
    setModalThumbFailed(false);
  }, [selectedSlide]);

  useEffect(() => {
    if (selectedSlide === null) return;
    const slides = SITE.tiktokSlides;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSlide(null);
      if (e.key === 'ArrowRight') {
        setSelectedSlide((prev) =>
          prev === null ? null : (prev + 1) % slides.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedSlide((prev) =>
          prev === null ? null : (prev - 1 + slides.length) % slides.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSlide]);

  const lookbookPhotos = SITE.photos.slice(11, 15); // Photos 12–15
  const activeSlide =
    selectedSlide !== null ? SITE.tiktokSlides[selectedSlide] : null;

  return (
    <>
      {/* Slide Card Section = TikTok Videos with Picture Placeholders */}
      <section
        ref={slideSectionRef}
        className="bg-obsidian text-ivory py-[clamp(64px,10vw,130px)] scroll-mt-[60px] overflow-x-clip"
      >
        <div className="max-w-[1180px] mx-auto px-5">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            className="font-display font-bold tracking-wider uppercase text-sm text-gold-bright mb-3"
          >
            03 / TikTok video reel
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="font-display font-extrabold heading-condensed uppercase text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] text-balance"
          >
            In motion
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.08, ease: SCROLL_EASE }}
            className="mt-4 text-sand"
          >
            Swipe through Brook BK’s TikTok video clips — choreography, freestyles, workshops and movement in frame.
          </motion.p>

          <motion.div style={{ x: stripParallaxX }}>
            <div
              ref={stripRef}
              tabIndex={0}
              aria-label="TikTok videos carousel"
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory mt-9 pb-4"
            >
              {SITE.tiktokSlides.map((slide, idx) => (
                <TikTokSlideCard
                  key={slide.id}
                  slide={slide}
                  index={idx}
                  total={SITE.tiktokSlides.length}
                  onSelect={setSelectedSlide}
                />
              ))}
            </div>
          </motion.div>

          <div className="flex gap-2.5 mt-2">
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              aria-label="Previous TikTok slide"
              className="inline-flex items-center gap-2 font-body font-semibold text-[0.85rem] px-4 py-[7px] rounded-full border border-gold/50 bg-transparent text-ivory cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:-rotate-[1.5deg] hover:bg-gold hover:border-gold hover:text-obsidian"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              aria-label="Next TikTok slide"
              className="inline-flex items-center gap-2 font-body font-semibold text-[0.85rem] px-4 py-[7px] rounded-full border border-gold/50 bg-transparent text-ivory cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:-rotate-[1.5deg] hover:bg-gold hover:border-gold hover:text-obsidian"
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* TikTok Video Slide Preview Modal */}
      {activeSlide && selectedSlide !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.title}
          onClick={() => setSelectedSlide(null)}
          className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[390px] aspect-[9/16] bg-obsidian border border-gold/60 overflow-hidden flex flex-col justify-between"
          >
            {activeSlide.videoUrl ? (
              <video
                src={activeSlide.videoUrl}
                poster={
                  activeSlide.thumbnailUrl && !modalThumbFailed
                    ? activeSlide.thumbnailUrl
                    : undefined
                }
                controls
                autoPlay
                playsInline
                className="absolute inset-0 w-full h-full object-cover bg-obsidian"
              />
            ) : activeSlide.thumbnailUrl && !modalThumbFailed ? (
              <img
                src={activeSlide.thumbnailUrl}
                alt={activeSlide.title}
                referrerPolicy="no-referrer"
                onError={() => setModalThumbFailed(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(212,176,106,0.22),transparent_55%),linear-gradient(155deg,#1d1d24_0%,#111114_100%)] flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full border border-gold/45 bg-obsidian/70 flex items-center justify-center text-gold-bright mb-4">
                  <Film className="w-7 h-7" aria-hidden="true" />
                </div>
                <p className="font-display font-bold uppercase tracking-widest text-xs text-gold-bright">
                  TikTok Video Slot · Picture Placeholder
                </p>
                <p className="text-sm text-sand mt-2 max-w-[28ch]">
                  Add a video file or TikTok link and thumbnail image in portfolioData.ts to play this clip here.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setSelectedSlide(null)}
              aria-label="Close TikTok preview"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/60 bg-obsidian/80 text-ivory cursor-pointer hover:bg-gold hover:text-obsidian transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="relative z-[1] mt-auto p-6 pt-20 bg-gradient-to-b from-transparent via-[#111114dd] to-obsidian">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-bright tabular-nums">
                TikTok {String(selectedSlide + 1).padStart(2, '0')} /{' '}
                {String(SITE.tiktokSlides.length).padStart(2, '0')} ·{' '}
                {activeSlide.duration}
              </p>
              <h3 className="font-display font-bold uppercase text-2xl mt-1 text-ivory">
                {activeSlide.title}
              </h3>
              <p className="text-xs text-sand mt-1">{activeSlide.caption}</p>

              <div className="flex items-center justify-between gap-3 mt-4">
                {activeSlide.tiktokUrl ? (
                  <a
                    href={activeSlide.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold text-obsidian text-xs font-semibold no-underline hover:bg-gold-bright transition-colors"
                  >
                    <span>Watch on TikTok</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-sand/70">
                    TikTok link coming soon
                  </span>
                )}

                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSlide(
                        (selectedSlide - 1 + SITE.tiktokSlides.length) %
                          SITE.tiktokSlides.length
                      )
                    }
                    aria-label="Previous TikTok slide"
                    className="px-3 py-1.5 rounded-full border border-gold/50 text-ivory text-sm cursor-pointer hover:bg-gold hover:text-obsidian transition-colors"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSlide(
                        (selectedSlide + 1) % SITE.tiktokSlides.length
                      )
                    }
                    aria-label="Next TikTok slide"
                    className="px-3 py-1.5 rounded-full border border-gold/50 text-ivory text-sm cursor-pointer hover:bg-gold hover:text-obsidian transition-colors"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Visual Lookbook & Watch Section (Photos 12–15 + Platform Links) */}
      <section
        id="videos"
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
            04 / Movement gallery & video portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="font-display font-extrabold heading-condensed uppercase text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] text-balance"
          >
            Watch
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            {VIDEO_CHANNELS.map((channel, idx) => {
              const url = SITE.videos[channel.key];
              const cardContent = (
                <>
                  <span
                    aria-hidden="true"
                    className="group-hover-pulse-play w-16 h-16 rounded-full bg-gold relative block after:content-[''] after:absolute after:left-[25px] after:top-[20px] after:border-l-[19px] after:border-l-obsidian after:border-y-[12px] after:border-y-transparent"
                  />
                  <div>
                    <h3 className="font-display font-bold heading-condensed uppercase leading-[1.05] text-[clamp(2.2rem,5vw,3.2rem)]">
                      {channel.name}
                    </h3>
                    <p className="text-taupe group-hover:text-sand transition-colors">
                      {url ? channel.activeLabel : 'Video link coming soon'}
                    </p>
                  </div>
                </>
              );

              if (url) {
                return (
                  <motion.a
                    key={channel.key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={SCROLL_REVEAL_VIEWPORT}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.1,
                      ease: SCROLL_EASE,
                    }}
                    className="group border border-obsidian/30 bg-paper p-[26px] min-h-[240px] flex flex-col justify-between no-underline transition-colors duration-250 hover:bg-obsidian hover:text-ivory"
                  >
                    {cardContent}
                  </motion.a>
                );
              }

              return (
                <motion.div
                  key={channel.key}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_REVEAL_VIEWPORT}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: SCROLL_EASE,
                  }}
                  className="group border border-obsidian/30 bg-paper p-[26px] min-h-[240px] flex flex-col justify-between transition-colors duration-250 hover:bg-obsidian hover:text-ivory"
                >
                  {cardContent}
                </motion.div>
              );
            })}
          </div>

          {/* Lookbook & Rehearsal Frames (Photos 12–15) */}
          <div className="mt-14 pt-10 border-t border-obsidian/20">
            <p className="font-display font-bold tracking-wider uppercase text-xs text-gold-deep mb-5">
              Community, Rehearsal & Movement Study
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {lookbookPhotos.map((photo, idx) => (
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
                    variant="light"
                    aspectClass="aspect-[3/4]"
                    onOpen={onOpenPhoto}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { PhotoSlot } from '../data/portfolioData';

interface PictureSlotProps {
  photo: PhotoSlot;
  variant?: 'light' | 'dark';
  aspectClass?: string;
  compact?: boolean;
  onOpen?: (photoIndex: number) => void;
}

export function PictureSlot({
  photo,
  variant = 'dark',
  aspectClass,
  compact = false,
  onOpen,
}: PictureSlotProps) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(photo.src) && !failed;

  const defaultAspect =
    photo.aspect === 'portrait'
      ? 'aspect-[3/4]'
      : photo.aspect === 'square'
      ? 'aspect-square'
      : 'aspect-[4/3]';

  const frameClass = aspectClass ?? defaultAspect;
  const isLight = variant === 'light';

  return (
    <figure
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onClick={onOpen ? () => onOpen(photo.index - 1) : undefined}
      onKeyDown={
        onOpen
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpen(photo.index - 1);
              }
            }
          : undefined
      }
      aria-label={
        onOpen ? `Open photo ${photo.index}: ${photo.title}` : photo.title
      }
      className={`group relative overflow-hidden border transition-all duration-300 ${frameClass} ${
        isLight
          ? 'bg-paper border-obsidian/20 text-obsidian hover:border-gold-deep'
          : 'bg-charcoal border-gold/30 text-ivory hover:border-gold-bright'
      } ${onOpen ? 'cursor-pointer' : ''}`}
    >
      {hasImage ? (
        <img
          src={photo.src}
          alt={`${photo.title} — ${photo.caption}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className={`absolute inset-0 flex flex-col justify-between ${
            compact ? 'p-3' : 'p-4 sm:p-5'
          } ${
            isLight
              ? 'bg-[radial-gradient(circle_at_25%_20%,#e9e2d4,transparent_60%),linear-gradient(135deg,#faf8f4_0%,#ebe5d8_100%)]'
              : 'bg-[radial-gradient(circle_at_25%_20%,rgba(184,149,82,0.18),transparent_58%),linear-gradient(135deg,#19191e_0%,#111114_100%)]'
          }`}
        >
          {/* Subtle architectural frame lines */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-2.5 border ${
              isLight ? 'border-gold-deep/25' : 'border-gold/20'
            }`}
          />

          <div className="relative flex items-center justify-between gap-2">
            <span
              className={`font-display font-bold tabular-nums tracking-wider uppercase ${
                compact ? 'text-[10px]' : 'text-xs'
              } ${isLight ? 'text-gold-deep' : 'text-gold-bright'}`}
            >
              Photo {String(photo.index).padStart(2, '0')} / 15
            </span>
            <ImageIcon
              aria-hidden="true"
              className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} ${
                isLight ? 'text-gold-deep/70' : 'text-gold/70'
              }`}
            />
          </div>

          <div className="relative flex flex-col items-center justify-center text-center my-auto px-2">
            <div
              className={`rounded-full border flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110 ${
                compact ? 'w-9 h-9' : 'w-12 h-12'
              } ${
                isLight
                  ? 'border-gold-deep/35 bg-ivory/80 text-gold-deep'
                  : 'border-gold/35 bg-obsidian/70 text-gold-bright'
              }`}
            >
              <ImageIcon
                aria-hidden="true"
                className={compact ? 'w-4 h-4' : 'w-5 h-5'}
              />
            </div>
            {!compact && (
              <span
                className={`text-[11px] uppercase tracking-widest font-semibold ${
                  isLight ? 'text-taupe' : 'text-sand/80'
                }`}
              >
                Picture Placeholder
              </span>
            )}
          </div>

          <div className="relative">
            <p
              className={`font-display font-bold uppercase leading-tight ${
                compact ? 'text-xs' : 'text-sm sm:text-base'
              }`}
            >
              {photo.title}
            </p>
            {!compact && (
              <p
                className={`text-xs mt-1 line-clamp-2 ${
                  isLight ? 'text-taupe' : 'text-sand/80'
                }`}
              >
                {photo.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {hasImage && !compact && (
        <figcaption className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-obsidian/90 via-obsidian/50 to-transparent text-ivory">
          <p className="font-display font-bold uppercase text-sm">
            {photo.title}
          </p>
          <p className="text-xs text-sand mt-0.5">{photo.caption}</p>
        </figcaption>
      )}
    </figure>
  );
}

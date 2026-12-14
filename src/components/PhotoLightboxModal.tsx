import { useEffect, useState } from 'react';
import { Image as ImageIcon, X } from 'lucide-react';
import type { PhotoSlot } from '../data/portfolioData';

interface PhotoLightboxModalProps {
  photos: PhotoSlot[];
  selectedIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function PhotoLightboxModal({
  photos,
  selectedIndex,
  onClose,
  onSelect,
}: PhotoLightboxModalProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelect((selectedIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelect((selectedIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onSelect, photos.length, selectedIndex]);

  if (selectedIndex === null) return null;
  const photo = photos[selectedIndex];
  if (!photo) return null;

  const hasImage = Boolean(photo.src) && failedSrc !== photo.src;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[520px] aspect-[3/4] bg-obsidian border border-gold/60 overflow-hidden flex items-end"
      >
        {hasImage ? (
          <img
            src={photo.src}
            alt={photo.title}
            referrerPolicy="no-referrer"
            onError={() => setFailedSrc(photo.src)}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(184,149,82,0.22),transparent_60%),linear-gradient(135deg,#19191e_0%,#111114_100%)] flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full border border-gold/45 bg-obsidian/70 flex items-center justify-center text-gold-bright mb-4">
              <ImageIcon className="w-7 h-7" aria-hidden="true" />
            </div>
            <p className="font-display font-bold uppercase tracking-widest text-xs text-gold-bright">
              Picture Placeholder · {String(photo.index).padStart(2, '0')} /{' '}
              {photos.length}
            </p>
            <p className="text-sm text-sand mt-2 max-w-[32ch]">
              {photo.caption}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo preview"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/60 bg-obsidian/80 text-ivory cursor-pointer hover:bg-gold hover:text-obsidian transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="relative w-full p-6 pt-20 bg-gradient-to-b from-transparent via-[#111114dd] to-obsidian flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-bright tabular-nums">
              Photo {String(photo.index).padStart(2, '0')} / {photos.length} ·{' '}
              {photo.section}
            </p>
            <h3 className="font-display font-bold uppercase text-2xl mt-1 text-ivory">
              {photo.title}
            </h3>
            <p className="text-xs text-sand mt-1">{photo.caption}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onSelect((selectedIndex - 1 + photos.length) % photos.length)
              }
              aria-label="Previous photo"
              className="px-3 py-1.5 rounded-full border border-gold/50 text-ivory text-sm cursor-pointer hover:bg-gold hover:text-obsidian transition-colors"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => onSelect((selectedIndex + 1) % photos.length)}
              aria-label="Next photo"
              className="px-3 py-1.5 rounded-full border border-gold/50 text-ivory text-sm cursor-pointer hover:bg-gold hover:text-obsidian transition-colors"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

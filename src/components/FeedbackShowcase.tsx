import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import type { FeedbackItem } from '../types/program';

interface FeedbackShowcaseProps {
  items: FeedbackItem[];
  variant?: 'emerald' | 'indigo' | 'industrial';
}

export function FeedbackShowcase({ items, variant = 'emerald' }: FeedbackShowcaseProps) {
  const [lightbox, setLightbox] = useState<FeedbackItem | null>(null);

  const isSharp = variant === 'industrial';

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  if (items.length === 0) return null;

  let halfTrack = [...items];
  while (halfTrack.length < 6) {
    halfTrack = [...halfTrack, ...items];
  }
  const marqueeItems = [...halfTrack, ...halfTrack];

  return (
    <div className="mt-8">
      {/* Smooth Infinite Marquee Gallery of Zalo Feedback Screenshots */}
      <div className="marquee-wrapper relative overflow-hidden py-2">
        <div className={`marquee-track items-stretch gap-4 ${lightbox ? 'is-paused' : ''}`}>
          {marqueeItems.map((item, idx) => (
            <button
              key={`${item.name}-${idx}`}
              type="button"
              onClick={() => setLightbox(item)}
              aria-label={`Xem ảnh phản hồi của ${item.name}`}
              className={`surface-card group flex shrink-0 cursor-pointer flex-col overflow-hidden p-2 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] ${
                isSharp ? 'rounded-sm' : 'rounded-2xl'
              }`}
            >
              <div
                className={`relative overflow-hidden border border-[var(--border-subtle)] ${
                  isSharp ? 'rounded-sm' : 'rounded-xl'
                }`}
              >
                {item.screenshot && (
                  <img
                    src={item.screenshot}
                    alt={`Phản hồi Zalo của học viên ${item.name}`}
                    loading="lazy"
                    className="block h-[250px] w-auto max-w-none transition-transform duration-300 group-hover:scale-[1.03] sm:h-[280px]"
                  />
                )}
                <span className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white opacity-90 ring-1 ring-white/25 transition-transform group-hover:scale-110">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-2 px-1 pb-0.5 text-center">
                <p className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                  {item.name}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && lightbox.screenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Phản hồi của học viên ${lightbox.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightbox(null)}
        >
          <div
            className={`relative z-10 max-h-[90vh] max-w-3xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-2xl ${
              isSharp ? 'rounded-sm' : 'rounded-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Đóng ảnh phản hồi"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/80 text-white ring-1 ring-white/25 transition hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={lightbox.screenshot}
              alt={`Phản hồi chi tiết của học viên ${lightbox.name}`}
              className={`max-h-[78vh] w-auto object-contain ${
                isSharp ? 'rounded-sm' : 'rounded-xl'
              }`}
            />

            <p className="mt-2.5 text-center text-xs font-semibold text-accent">
              {lightbox.name}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

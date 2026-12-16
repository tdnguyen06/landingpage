import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, X, ZoomIn } from 'lucide-react';
import type { FeedbackItem } from '../types/program';

interface FeedbackShowcaseProps {
  items: FeedbackItem[];
  variant?: 'emerald' | 'indigo' | 'industrial';
}

export function FeedbackShowcase({ items, variant = 'emerald' }: FeedbackShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState<FeedbackItem | null>(null);

  const isSharp = variant === 'industrial';

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  if (items.length === 0) return null;

  const activeItem = items[activeIndex] ?? items[0];
  // Duplicate items enough times so the two halves fill wide desktop viewports cleanly for seamless -50% looping
  const halfTrack = items.length < 4 ? [...items, ...items] : items;
  const marqueeItems = [...halfTrack, ...halfTrack];

  return (
    <div className="mt-10">
      {/* 1. Interactive Testimonial Quote Carousel Card */}
      <div
        className={`surface-card relative overflow-hidden p-6 shadow-sm sm:p-9 ${
          isSharp ? 'rounded-sm' : 'rounded-3xl'
        }`}
      >
        <Quote
          className="h-9 w-9 text-highlight opacity-40"
          aria-hidden="true"
        />

        <div className="mt-4">
          <p className="text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
            “{activeItem.quote}”
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
            <div>
              <p className="text-base font-bold text-[var(--text-primary)]">
                {activeItem.name}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {activeItem.role}
              </p>
            </div>
            <span
              className={`pill-accent px-3 py-1 text-xs font-semibold ${
                isSharp ? 'rounded-sm font-mono-tech uppercase' : 'rounded-full'
              }`}
            >
              {activeItem.cohort}
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {items.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Xem nhận xét ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  idx === activeIndex
                    ? 'w-7 bg-[var(--brand-highlight)]'
                    : 'w-2.5 bg-[var(--border-strong)] opacity-50 hover:opacity-80'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Nhận xét trước"
              className={`surface-elevated flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:border-[var(--brand-highlight-border)] hover:text-highlight ${
                isSharp ? 'rounded-sm' : 'rounded-xl'
              }`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Nhận xét tiếp theo"
              className={`surface-elevated flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--text-primary)] transition-colors hover:border-[var(--brand-highlight-border)] hover:text-highlight ${
                isSharp ? 'rounded-sm' : 'rounded-xl'
              }`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Smooth Infinite Marquee Gallery of Zalo Feedback Screenshots */}
      <div className="marquee-wrapper relative mt-8 overflow-hidden py-2">
        <div className={`marquee-track gap-4 ${lightbox ? 'is-paused' : ''}`}>
          {marqueeItems.map((item, idx) => (
            <button
              key={`${item.name}-${idx}`}
              type="button"
              onClick={() => setLightbox(item)}
              aria-label={`Xem ảnh phản hồi của ${item.name}`}
              className={`surface-card group flex w-[240px] shrink-0 cursor-pointer flex-col overflow-hidden p-2.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:w-[280px] ${
                isSharp ? 'rounded-sm' : 'rounded-2xl'
              }`}
            >
              <div
                className={`relative aspect-[4/4.2] w-full overflow-hidden border border-[var(--border-subtle)] bg-[#e2e9f1] ${
                  isSharp ? 'rounded-sm' : 'rounded-xl'
                }`}
              >
                {item.screenshot && (
                  <img
                    src={item.screenshot}
                    alt={`Phản hồi Zalo của học viên ${item.name}`}
                    loading="lazy"
                    className="h-full w-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )}
                <span className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white opacity-90 ring-1 ring-white/25 transition-transform group-hover:scale-110">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-2.5 px-1 pb-1">
                <p className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                  {item.name}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[var(--text-muted)]">
                  {item.quote}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Lightbox Modal */}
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
              {lightbox.name} — {lightbox.quote}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

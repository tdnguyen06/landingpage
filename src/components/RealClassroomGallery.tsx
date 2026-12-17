import { useEffect, useState } from 'react';
import { Monitor, X, ZoomIn } from 'lucide-react';

interface ClassroomPhoto {
  id: string;
  imageUrl: string;
  mode: string;
  title: string;
  caption: string;
}

const REAL_ONLINE_PHOTOS: ClassroomPhoto[] = [
  {
    id: 'online-1',
    imageUrl: '/images/classroom/online-1.jpg',
    mode: 'Lớp Online • Google Meet',
    title: 'Buổi học Online trực tiếp & ghi hình 100%',
    caption: 'Giảng viên chia sẻ màn hình, giảng trực tiếp kiến trúc hệ thống và sửa bài ngay trên lớp.',
  },
  {
    id: 'online-2',
    imageUrl: '/images/classroom/online-2.jpg',
    mode: 'Lớp Online • Tương tác 1-1',
    title: 'Kèm sát từng học viên trong lớp sĩ số nhỏ',
    caption: 'Học viên trao đổi trực tiếp, hỏi đáp lỗi thực tế và được review tiến độ xuyên suốt buổi học.',
  },
];

interface RealClassroomGalleryProps {
  variant?: 'emerald' | 'indigo' | 'industrial';
}

export function RealClassroomGallery({ variant = 'emerald' }: RealClassroomGalleryProps) {
  const [lightbox, setLightbox] = useState<ClassroomPhoto | null>(null);
  const isSharp = variant === 'industrial';

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <div className="mb-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
          Hình ảnh lớp học Online thực tế
        </h3>
        <span className="text-accent text-xs font-semibold">
          Bấm vào ảnh để xem rõ chi tiết
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {REAL_ONLINE_PHOTOS.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightbox(photo)}
            className={`surface-card group flex cursor-pointer flex-col overflow-hidden p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] ${
              isSharp ? 'rounded-sm' : 'rounded-2xl'
            }`}
          >
            <div
              className={`relative aspect-[16/9] w-full overflow-hidden border border-[var(--border-subtle)] bg-black ${
                isSharp ? 'rounded-sm' : 'rounded-xl'
              }`}
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span
                className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 bg-black/80 px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/20 backdrop-blur-sm ${
                  isSharp ? 'rounded-sm font-mono-tech' : 'rounded-full'
                }`}
              >
                <Monitor className="h-3 w-3 text-emerald-400" />
                {photo.mode}
              </span>
              <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white ring-1 ring-white/25 transition-transform group-hover:scale-110">
                <ZoomIn className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-3 px-1 pb-1">
              <p className="text-sm font-extrabold text-[var(--text-primary)]">{photo.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {photo.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightbox(null)}
        >
          <div
            className={`relative z-10 max-h-[90vh] max-w-4xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-2xl ${
              isSharp ? 'rounded-sm' : 'rounded-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Đóng ảnh lớp học"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/80 text-white ring-1 ring-white/25 transition hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightbox.imageUrl}
              alt={lightbox.title}
              className={`max-h-[78vh] w-auto object-contain ${
                isSharp ? 'rounded-sm' : 'rounded-xl'
              }`}
            />
            <p className="mt-2.5 text-center text-xs font-semibold text-accent">
              {lightbox.title} — {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

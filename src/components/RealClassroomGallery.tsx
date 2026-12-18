import { useEffect, useState } from 'react';
import { Monitor, X, ZoomIn } from 'lucide-react';

interface ClassroomPhoto {
  id: string;
  imageUrl: string;
  alt: string;
}

const REAL_ONLINE_PHOTOS: ClassroomPhoto[] = [
  {
    id: 'class-1',
    imageUrl: '/images/classroom/class-1.jpg',
    alt: 'Hình ảnh lớp học Online thực tế tại Học viện',
  },
  {
    id: 'class-2',
    imageUrl: '/images/classroom/class-2.jpg',
    alt: 'Hình ảnh buổi học Online tương tác trực tiếp cùng giảng viên',
  },
  {
    id: 'class-3',
    imageUrl: '/images/classroom/class-3.jpg',
    alt: 'Hình ảnh học viên thực hành trực tiếp trên lớp Online',
  },
  {
    id: 'class-4',
    imageUrl: '/images/classroom/class-4.jpg',
    alt: 'Hình ảnh lớp học Online sĩ số nhỏ kèm sát từng học viên',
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
          Không khí lớp học Online thực tế tại Học viện
        </h3>
        <span className="text-accent text-xs font-semibold">
          Bấm vào ảnh để xem rõ
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {REAL_ONLINE_PHOTOS.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightbox(photo)}
            aria-label="Phóng to ảnh lớp học"
            className={`surface-card group relative block cursor-pointer overflow-hidden p-2 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] ${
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
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span
                className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/20 backdrop-blur-sm ${
                  isSharp ? 'rounded-sm font-mono-tech' : 'rounded-full'
                }`}
              >
                <Monitor className="h-3 w-3 text-emerald-400" />
                Lớp Online
              </span>
              <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white ring-1 ring-white/25 transition-transform group-hover:scale-110">
                <ZoomIn className="h-4 w-4" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ảnh lớp học Online thực tế"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightbox(null)}
        >
          <div
            className={`relative z-10 max-h-[90vh] max-w-4xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 shadow-2xl ${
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
              alt={lightbox.alt}
              className={`max-h-[82vh] w-auto object-contain ${
                isSharp ? 'rounded-sm' : 'rounded-xl'
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}

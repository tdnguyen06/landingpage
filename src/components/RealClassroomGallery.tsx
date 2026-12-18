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
    id: 'class-1',
    imageUrl: '/images/classroom/class-1.jpg',
    mode: 'Lớp Online • 20:24',
    title: 'Thực chiến triển khai sản phẩm trực tiếp trên lớp',
    caption: 'Giảng viên và học viên cùng chạy demo, kiểm tra sản phẩm trực tiếp qua Google Meet với lớp sĩ số nhỏ.',
  },
  {
    id: 'class-2',
    imageUrl: '/images/classroom/class-2.jpg',
    mode: 'Lớp Online • Tương tác 1-1',
    title: 'Vẽ sơ đồ hệ thống & hỏi đáp sôi nổi trực tiếp',
    caption: 'Phân tích kiến trúc từng bước, học viên trao đổi thẳng trên khung chat và được giải đáp ngay tại buổi học.',
  },
  {
    id: 'class-3',
    imageUrl: '/images/classroom/class-3.jpg',
    mode: 'Lớp Online • Thực hành',
    title: 'Thực hành dòng lệnh & quản trị hạ tầng thực tế',
    caption: 'Cầm tay chỉ việc trực tiếp trên môi trường Ubuntu/Linux, hiểu rõ cấu trúc hệ thống thay vì học lý thuyết suông.',
  },
  {
    id: 'class-4',
    imageUrl: '/images/classroom/class-4.jpg',
    mode: 'Lớp Online • 22:02',
    title: 'Hướng dẫn quy trình CI/CD & triển khai chuẩn doanh nghiệp',
    caption: 'Review từng dòng cấu hình thực tế, ghi hình 100% buổi học để học viên dễ dàng ôn lại bất cứ lúc nào.',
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

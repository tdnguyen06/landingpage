import { Calendar, ExternalLink } from 'lucide-react';
import type { ProgramData } from '../types/program';

interface FooterProps {
  program: ProgramData;
  onOpenRegisterModal: () => void;
}

export function Footer({ program, onOpenRegisterModal }: FooterProps) {
  return (
    <>
      <footer className="bg-[var(--bg-page)] pt-12 pb-24 sm:pb-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <div className="text-base font-extrabold text-[var(--text-primary)]">
              {program.brand}
            </div>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[var(--text-muted)]">
              Nội dung chính thức của chương trình {program.name} được nạp động từ{' '}
              <code className="font-mono-tech">/data/{program.id}.json</code>, hỗ trợ cập nhật nội dung không cần chỉnh sửa mã nguồn.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a href="#lo-trinh" className="text-[var(--text-secondary)] transition hover:text-emerald-500">
              Lộ trình
            </a>
            <a href="#dac-quyen" className="text-[var(--text-secondary)] transition hover:text-emerald-500">
              Đặc quyền
            </a>
            <a href="#thong-tin" className="text-[var(--text-secondary)] transition hover:text-emerald-500">
              Học phí &amp; Đầu ra
            </a>
            <a
              href={program.enrollment.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 font-bold text-amber-700 dark:text-amber-300"
            >
              <span>{program.enrollment.websiteLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating bottom-right CTA pill */}
      <button
        type="button"
        onClick={onOpenRegisterModal}
        className="btn-gold fixed right-5 bottom-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 text-xs font-extrabold sm:px-5"
      >
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
        <Calendar className="h-4 w-4" />
        <span>Đăng ký giữ chỗ</span>
        <span className="rounded-full bg-emerald-950/15 px-2 py-0.5 text-[11px] font-bold">
          {program.learningFormat}
        </span>
      </button>
    </>
  );
}

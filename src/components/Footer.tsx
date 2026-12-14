import { Calendar, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import type { ProgramData } from '../types/program';

interface FooterProps {
  program: ProgramData;
  onOpenRegisterModal: () => void;
}

export function Footer({ program, onOpenRegisterModal }: FooterProps) {
  return (
    <>
      <footer className="bg-[var(--bg-page)] pt-12 pb-32 sm:pb-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <div className="text-base font-extrabold text-[var(--text-primary)]">
              {program.brand}
            </div>
            <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[var(--text-muted)]">
              Hotline tư vấn: <strong className="text-[var(--text-primary)]">{program.contact.hotlineDisplay}</strong> • Zalo: <strong className="text-[var(--text-primary)]">{program.contact.zaloDisplay}</strong> • Hình thức đào tạo: {program.learningFormat}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a href="#lo-trinh" className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]">
              Lộ trình
            </a>
            <a href="#dac-quyen" className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]">
              Đặc quyền
            </a>
            <a href="#hinh-anh" className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]">
              Lớp học
            </a>
            <a href="#feedback" className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]">
              Feedback
            </a>
            <a
              href={program.enrollment.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-highlight inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-bold"
            >
              <span>{program.enrollment.websiteLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Quick Connect Bar: Call + Zalo + Register */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-5 sm:bottom-5">
        <div className="flex items-center gap-2">
          <a
            href={`tel:${program.contact.hotlineTel}`}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-emerald-600/35 transition hover:-translate-y-0.5 hover:bg-emerald-500"
            aria-label={`Gọi nhanh ${program.contact.hotlineDisplay}`}
          >
            <Phone className="h-4 w-4 animate-pulse" />
            <span className="hidden sm:inline">Gọi {program.contact.hotlineDisplay}</span>
            <span className="sm:hidden">Gọi nhanh</span>
          </a>

          <a
            href={program.contact.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0068FF] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-[#0068FF]/35 transition hover:-translate-y-0.5 hover:brightness-110"
            aria-label={`Kết nối Zalo ${program.contact.zaloDisplay}`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>Zalo nhanh</span>
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenRegisterModal}
          className="btn-cta inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 text-xs font-extrabold sm:px-5"
        >
          <Calendar className="h-4 w-4" />
          <span>Đăng ký nhận tư vấn</span>
        </button>
      </div>
    </>
  );
}

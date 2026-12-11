import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import type { ProgramData } from '../types/program';

interface NavbarProps {
  program: ProgramData;
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenRegisterModal: () => void;
}

export function Navbar({
  program,
  activeSection,
  isDark,
  onToggleTheme,
  onOpenRegisterModal,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'lo-trinh', label: 'Lộ trình' },
    { id: 'dac-quyen', label: 'Đặc quyền' },
    ...(program.benefits.length > 0
      ? [{ id: 'loi-ich', label: program.benefitsTitle ?? 'Lợi ích' }]
      : program.messaging.length > 0
        ? [{ id: 'loi-ich', label: 'Định hướng' }]
        : []),
    { id: 'thong-tin', label: 'Học phí & Đầu ra' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/90 backdrop-blur-md">
      {/* Top Announcement Bar */}
      <div className="border-b border-[var(--border-subtle)] bg-emerald-50/90 dark:bg-[#030d07]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-2 text-[var(--text-secondary)]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
            <span className="font-medium line-clamp-1">{program.announcementText}</span>
          </div>
          <button
            type="button"
            onClick={onOpenRegisterModal}
            className="btn-gold inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-bold"
          >
            Giữ chỗ
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-gradient-to-br from-emerald-500/20 to-emerald-900/40 shadow-inner">
            <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
              <circle cx="18" cy="18" r="14" stroke="#22c55e" strokeWidth="2" strokeDasharray="4 2" />
              <path
                d="M11 23L16 11L21 23M13 19.5H19"
                stroke="#facc15"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M23.5 13V23M23.5 13H26.5"
                stroke="#4ade80"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5 text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
              <span className="text-emerald-600 dark:text-emerald-400">{program.brandBadge}</span>
              <span className="opacity-40">|</span>
              <span className="truncate">{program.shortLabel}</span>
            </div>
            <div className="truncate text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              {program.subtitle ?? `Đào tạo ${program.learningFormat} • ${program.duration}`}
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 text-sm font-medium lg:flex" aria-label="Điều hướng chính">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 transition ${
                  isActive
                    ? 'bg-emerald-500/15 font-bold text-emerald-700 dark:text-emerald-300'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-emerald-600 dark:hover:text-emerald-400'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-emerald-400/50"
            aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">Sáng</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-emerald-700" />
                <span className="hidden sm:inline">Tối</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenRegisterModal}
            className="hidden cursor-pointer items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-700 dark:text-amber-300 transition hover:bg-amber-400/20 sm:inline-flex"
          >
            <span>Giữ chỗ</span>
            <span className="rounded-md bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-950">
              {program.learningFormat}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] lg:hidden"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Điều hướng di động">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegisterModal();
              }}
              className="btn-gold mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3 text-sm font-extrabold"
            >
              <span>Giữ chỗ lớp khai giảng ({program.learningFormat})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

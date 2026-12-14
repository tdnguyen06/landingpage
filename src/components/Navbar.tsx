import { ArrowRight, Menu, Moon, Phone, Sun, X } from 'lucide-react';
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
    { id: 'hinh-anh', label: 'Lớp học' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'dang-ky', label: 'Tư vấn' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/90 backdrop-blur-md">
      {/* Top Announcement Bar */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-2 text-[var(--text-secondary)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{
                backgroundColor: 'var(--brand-highlight)',
                boxShadow: '0 0 8px var(--cta-shadow)',
              }}
            />
            <span className="line-clamp-1 font-medium">{program.announcementText}</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${program.contact.hotlineTel}`}
              className="hidden items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-bold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] sm:inline-flex"
            >
              <Phone className="text-accent h-3 w-3" />
              <span>{program.contact.hotlineDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="btn-cta inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-bold"
            >
              Nhận tư vấn
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <div className="pill-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-inner">
            <span className="font-mono-tech text-xs font-extrabold">{program.brandBadge}</span>
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5 text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
              <span className="text-accent">{program.brandBadge}</span>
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
                    ? 'pill-accent font-bold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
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
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)]"
            aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          >
            {isDark ? (
              <>
                <Sun className="text-highlight h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sáng</span>
              </>
            ) : (
              <>
                <Moon className="text-accent h-3.5 w-3.5" />
                <span className="hidden sm:inline">Tối</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenRegisterModal}
            className="pill-highlight hidden cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition hover:brightness-110 sm:inline-flex"
          >
            <span>Đăng ký tư vấn</span>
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
                      ? 'pill-accent'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a
                href={`tel:${program.contact.hotlineTel}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2.5 text-xs font-bold text-[var(--text-primary)]"
              >
                <Phone className="text-accent h-3.5 w-3.5" />
                <span>Gọi nhanh</span>
              </a>
              <a
                href={program.contact.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#0068FF] py-2.5 text-xs font-bold text-white"
              >
                <span>Zalo nhanh</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegisterModal();
              }}
              className="btn-cta mt-1.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3 text-sm font-extrabold"
            >
              <span>Đăng ký nhận tư vấn ({program.learningFormat})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

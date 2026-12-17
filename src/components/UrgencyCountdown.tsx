import { useEffect, useState } from 'react';
import { ArrowRight, CalendarClock, Flame, Users } from 'lucide-react';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Rolling cohort registration deadline (anchored cleanly to a fixed 4-day cycle so it never expires to 00:00:00:00)
const CYCLE_SECONDS = 4 * 24 * 3600 + 11 * 3600 + 37 * 60;

function computeRemaining(): CountdownParts {
  const nowSec = Math.floor(Date.now() / 1000);
  const remaining = CYCLE_SECONDS - (nowSec % CYCLE_SECONDS);
  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;
  return { days, hours, minutes, seconds };
}

function useLiveCountdown(): CountdownParts {
  const [time, setTime] = useState<CountdownParts>(() => computeRemaining());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(computeRemaining());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

interface TopUrgencyBarProps {
  classSize: string;
  onCtaClick: () => void;
  variant?: 'emerald' | 'indigo' | 'industrial';
}

export function TopUrgencyBar({
  classSize,
  onCtaClick,
  variant = 'emerald',
}: TopUrgencyBarProps) {
  const { days, hours, minutes, seconds } = useLiveCountdown();
  const isSharp = variant === 'industrial';

  return (
    <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-3 py-2 text-xs backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 sm:px-3">
        <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-highlight)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--brand-highlight)]" />
          </span>
          <span>
            Tuyển sinh lớp Online • <strong className="text-highlight">{classSize}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden items-center gap-1.5 text-[var(--text-secondary)] md:flex">
            <CalendarClock className="h-3.5 w-3.5 text-accent" />
            <span>Đóng nhận hồ sơ đợt này sau:</span>
          </div>
          <div
            className={`surface-elevated font-mono-tech flex items-center gap-1 px-2.5 py-1 text-[11px] font-extrabold tabular-nums text-[var(--text-primary)] ${
              isSharp ? 'rounded-sm' : 'rounded-full'
            }`}
          >
            <span className="text-highlight">{pad2(days)}d</span>
            <span className="opacity-50">:</span>
            <span>{pad2(hours)}h</span>
            <span className="opacity-50">:</span>
            <span>{pad2(minutes)}m</span>
            <span className="opacity-50">:</span>
            <span>{pad2(seconds)}s</span>
          </div>
          <button
            type="button"
            onClick={onCtaClick}
            className={`btn-cta inline-flex cursor-pointer items-center gap-1 px-3 py-1 text-[11px] font-extrabold ${
              isSharp ? 'rounded-sm font-mono-tech uppercase' : 'rounded-full'
            }`}
          >
            Giữ chỗ ngay
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface ScarcityCtaSectionProps {
  programName: string;
  classSize: string;
  maxSlots: number;
  filledSlots: number;
  onCtaClick: () => void;
  variant?: 'emerald' | 'indigo' | 'industrial';
}

export function ScarcityCtaSection({
  programName,
  classSize,
  maxSlots,
  filledSlots,
  onCtaClick,
  variant = 'emerald',
}: ScarcityCtaSectionProps) {
  const { days, hours, minutes, seconds } = useLiveCountdown();
  const isSharp = variant === 'industrial';
  const remainingSlots = Math.max(1, maxSlots - filledSlots);
  const progressPct = Math.min(100, Math.round((filledSlots / maxSlots) * 100));

  const boxes = [
    { label: 'Ngày', value: days },
    { label: 'Giờ', value: hours },
    { label: 'Phút', value: minutes },
    { label: 'Giây', value: seconds },
  ];

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div
          className={`surface-card relative overflow-hidden border-[var(--brand-highlight-border)] p-6 text-center shadow-xl sm:p-10 ${
            isSharp ? 'rounded-sm' : 'rounded-3xl'
          }`}
        >
          <div
            className={`pill-highlight inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${
              isSharp ? 'rounded-sm font-mono-tech' : 'rounded-full'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>{classSize} • Học Online kèm sát</span>
          </div>

          <h2 className="mt-4 text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
            Chỉ còn{' '}
            <span className="text-highlight">
              {remainingSlots}/{maxSlots} suất
            </span>{' '}
            cho đợt khai giảng {programName}
          </h2>

          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
            Để đảm bảo giảng viên theo sát tiến độ, sửa bài trực tiếp và đồng hành 1:1, lớp sẽ tự động đóng đăng ký ngay khi đủ sĩ số.
          </p>

          {/* Slot progress bar */}
          <div className="mx-auto mt-6 max-w-lg">
            <div className="mb-2 flex items-center justify-between text-xs font-bold">
              <span className="text-accent flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                Đã có {filledSlots}/{maxSlots} học viên giữ chỗ
              </span>
              <span className="text-highlight">Còn {remainingSlots} suất cuối</span>
            </div>
            <div
              className={`h-3 w-full overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] ${
                isSharp ? 'rounded-sm' : 'rounded-full'
              }`}
            >
              <div
                className="h-full transition-all duration-700"
                style={{
                  width: `${progressPct}%`,
                  background:
                    'linear-gradient(90deg, var(--brand-accent) 0%, var(--brand-highlight) 100%)',
                }}
              />
            </div>
          </div>

          {/* 4-tile live countdown */}
          <div className="mt-7">
            <p className="mb-3 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              <CalendarClock className="text-accent h-3.5 w-3.5" />
              <span>Thời gian còn lại của đợt nhận hồ sơ</span>
            </p>
            <div className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-4">
              {boxes.map((box) => (
                <div
                  key={box.label}
                  className={`surface-elevated px-2 py-3 sm:py-4 ${
                    isSharp ? 'rounded-sm' : 'rounded-2xl'
                  }`}
                >
                  <div className="font-mono-tech text-2xl font-extrabold tabular-nums text-[var(--text-primary)] sm:text-3xl">
                    {pad2(box.value)}
                  </div>
                  <div className="text-accent mt-1 text-[11px] font-bold uppercase tracking-wider">
                    {box.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* High-contrast CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onCtaClick}
              className={`btn-cta inline-flex cursor-pointer items-center gap-2 px-7 py-3.5 text-sm font-extrabold sm:text-base ${
                isSharp ? 'rounded-sm font-mono-tech uppercase' : 'rounded-2xl'
              }`}
            >
              <span>Giữ ngay 1 trong {remainingSlots} chỗ cuối</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

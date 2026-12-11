import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Laptop,
  Layers,
  Play,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import type { ProgramData } from '../types/program';
import { UnavailableBadge } from './UnavailableBadge';

interface HeroSectionProps {
  program: ProgramData;
  onOpenRegisterModal: () => void;
}

const PROGRAM_ICONS: Record<string, typeof Sparkles> = {
  'ai-engineer-360': Sparkles,
  'ai-mobile-app-engineer-pro': Smartphone,
  'embedded-iot-engineer': Cpu,
};

export function HeroSection({ program, onOpenRegisterModal }: HeroSectionProps) {
  const [hoveredStageIndex, setHoveredStageIndex] = useState<number | null>(null);
  const ActiveIcon = PROGRAM_ICONS[program.id] ?? Layers;
  const barCount = Math.min(Math.max(program.roadmap.length, 6), 8);
  const inspectedStage =
    hoveredStageIndex !== null
      ? program.roadmap[hoveredStageIndex]
      : program.roadmap[program.roadmap.length - 1];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] dark:hero-glow-dark hero-glow-light grid-pattern"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-20">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            <ActiveIcon className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
            <span>
              {program.brand} • Hình thức {program.learningFormat}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {program.name}
            <span className="mt-2 block text-2xl text-amber-600 dark:text-amber-400 sm:text-3xl">
              {program.slogan}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {program.description}
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-[var(--text-secondary)]">
            {program.orientation.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="btn-gold inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold"
            >
              <span>Giữ chỗ lớp khai giảng</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#lo-trinh"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-emerald-400"
            >
              <Play className="h-4 w-4 text-emerald-500" />
              <span>Xem lộ trình đào tạo</span>
            </a>
          </div>

          {/* Key Program Metrics Box */}
          <div className="surface-card mt-8 grid grid-cols-2 gap-3 rounded-2xl p-4 sm:grid-cols-4">
            <div className="surface-elevated rounded-xl p-3">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">Thời gian</div>
              <div className="mt-1 font-mono-tech text-sm font-extrabold text-amber-600 dark:text-amber-300">
                {program.duration}
              </div>
            </div>
            <div className="surface-elevated rounded-xl p-3">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">Quy mô lớp</div>
              <div className="mt-1 text-xs font-bold text-[var(--text-primary)]">
                {program.classSize}
              </div>
            </div>
            <div className="surface-elevated rounded-xl p-3">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">Hình thức</div>
              <div className="mt-1 text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                {program.learningFormat}
              </div>
            </div>
            <div className="surface-elevated rounded-xl p-3">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">Học phí ưu đãi</div>
              <div className="mt-1">
                {program.pricing.discountedFee ? (
                  <span className="text-xs font-extrabold text-amber-600 dark:text-amber-300">
                    {program.pricing.discountedFee}
                  </span>
                ) : (
                  <UnavailableBadge label={program.unavailableLabel} compact />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Interactive Program Blueprint Card */}
        <div className="lg:col-span-5">
          <div className="surface-card relative rounded-3xl p-5 shadow-[0_24px_60px_-15px_rgba(16,185,129,0.22)] sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-500">
                  <ActiveIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {program.brand}
                  </div>
                  <div className="text-base font-extrabold text-[var(--text-primary)]">
                    {program.name}
                  </div>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                <Laptop className="h-3 w-3" />
                {program.learningFormat}
              </span>
            </div>

            {/* Interactive Ascending Stage Bar Visual */}
            <div className="surface-elevated mt-4 rounded-2xl p-4">
              <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--text-secondary)]">
                  {program.roadmapTitle}
                </span>
                <span className="font-semibold text-amber-600 dark:text-amber-300">
                  Di chuột vào cột để xem
                </span>
              </div>

              <div className="flex h-28 items-end gap-2">
                {Array.from({ length: barCount }).map((_, idx) => {
                  const stage = program.roadmap[idx];
                  const heightPercent = Math.round(32 + ((idx + 1) / barCount) * 68);
                  const isTopTwo = idx >= barCount - 2;
                  const isActiveBar =
                    hoveredStageIndex === idx || (hoveredStageIndex === null && idx === barCount - 1);
                  return (
                    <button
                      key={stage?.order ?? idx}
                      type="button"
                      onMouseEnter={() => setHoveredStageIndex(idx)}
                      onFocus={() => setHoveredStageIndex(idx)}
                      onClick={() => setHoveredStageIndex(idx)}
                      className="group relative flex h-full flex-1 cursor-pointer flex-col justify-end text-center focus:outline-none"
                      aria-label={stage ? `Giai đoạn ${stage.order}: ${stage.title}` : undefined}
                    >
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className={`w-full rounded-t-lg transition-all duration-200 ${
                          isTopTwo
                            ? 'bg-gradient-to-t from-amber-500 to-yellow-300 shadow-[0_0_16px_rgba(250,204,21,0.35)]'
                            : 'bg-gradient-to-t from-emerald-700 to-emerald-400'
                        } ${isActiveBar ? 'ring-2 ring-amber-300 ring-offset-1 ring-offset-transparent brightness-110' : 'opacity-85 hover:opacity-100'}`}
                      />
                      <span
                        className={`mt-1.5 font-mono-tech text-[10px] font-bold ${
                          isActiveBar ? 'text-amber-500 dark:text-amber-300' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {stage?.order ?? idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {inspectedStage && (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs">
                  <div className="min-w-0">
                    <span className="font-mono-tech font-bold text-emerald-600 dark:text-emerald-400">
                      #{inspectedStage.order}
                    </span>{' '}
                    <span className="font-semibold text-[var(--text-primary)]">
                      {inspectedStage.title}
                    </span>
                  </div>
                  {inspectedStage.duration && (
                    <span className="font-mono-tech shrink-0 rounded-md bg-amber-400/15 px-2 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                      {inspectedStage.duration}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* 3 Highlight Tech Tiles */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {program.techStack.slice(0, 3).map((tech, idx) => (
                <div key={tech} className="surface-elevated rounded-xl p-2.5 text-center">
                  <div
                    className={`truncate text-xs font-bold ${
                      idx === 0
                        ? 'text-amber-600 dark:text-amber-300'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {tech}
                  </div>
                  <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">Trọng tâm</div>
                </div>
              ))}
            </div>

            {/* Bottom Summary Pill inside Card */}
            <div className="surface-elevated mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5">
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5 text-emerald-500" />
                  <span>
                    Thời gian: <strong className="text-[var(--text-primary)]">{program.duration}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Users className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{program.classSize}</span>
                </div>
              </div>

              <div className="text-right">
                {program.pricing.discountedFee ? (
                  <div className="rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-emerald-950">
                    {program.pricing.discountedFee}
                  </div>
                ) : (
                  <UnavailableBadge label={`Học phí: ${program.unavailableLabel}`} compact />
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-400/45 bg-amber-400/10 py-2.5 text-xs font-bold text-amber-700 dark:text-amber-300 transition hover:bg-amber-400 hover:text-emerald-950"
            >
              <span>Đăng ký giữ chỗ ({program.learningFormat})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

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
      className="hero-glow grid-pattern relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-20">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="pill-highlight mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider">
            <ActiveIcon className="h-3.5 w-3.5" />
            <span>
              {program.brand} • Hình thức {program.learningFormat}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {program.name}
            <span className="text-highlight mt-2 block text-2xl sm:text-3xl">
              {program.slogan}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {program.description}
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-[var(--text-secondary)]">
            {program.orientation.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="btn-cta inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold"
            >
              <span>Đăng ký nhận tư vấn lộ trình</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#lo-trinh"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:brightness-110"
            >
              <Play className="text-accent h-4 w-4" />
              <span>Xem lộ trình đào tạo</span>
            </a>
          </div>

          {/* Key Program Metrics Box (No tuition/prices displayed) */}
          <div className="surface-card mt-8 grid grid-cols-2 gap-3 rounded-2xl p-4 sm:grid-cols-4">
            <div className="surface-elevated rounded-xl p-3">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">Thời gian</div>
              <div className="text-highlight font-mono-tech mt-1 text-sm font-extrabold">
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
              <div className="text-accent mt-1 text-sm font-extrabold">
                {program.learningFormat}
              </div>
            </div>
            <div className="surface-elevated rounded-xl p-3">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">Tư vấn chi tiết</div>
              <div className="text-highlight mt-1 text-xs font-extrabold">
                Hỗ trợ 1:1 trực tiếp
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Interactive Program Blueprint Card */}
        <div className="lg:col-span-5">
          <div className="surface-card relative rounded-3xl p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="pill-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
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
              <span className="pill-accent inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold">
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
                <span className="text-highlight font-semibold">Di chuột vào cột để xem</span>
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
                          isTopTwo ? 'bar-top' : 'bar-base'
                        } ${isActiveBar ? 'brightness-110 ring-2 ring-white/50' : 'opacity-85 hover:opacity-100'}`}
                      />
                      <span
                        className={`mt-1.5 font-mono-tech text-[10px] font-bold ${
                          isActiveBar ? 'text-highlight' : 'text-[var(--text-muted)]'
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
                    <span className="text-accent font-mono-tech font-bold">
                      #{inspectedStage.order}
                    </span>{' '}
                    <span className="font-semibold text-[var(--text-primary)]">
                      {inspectedStage.title}
                    </span>
                  </div>
                  {inspectedStage.duration && (
                    <span className="pill-highlight font-mono-tech shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold">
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
                      idx === 0 ? 'text-highlight' : 'text-accent'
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
                  <Clock className="text-accent h-3.5 w-3.5" />
                  <span>
                    Thời gian: <strong className="text-[var(--text-primary)]">{program.duration}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Users className="text-accent h-3.5 w-3.5" />
                  <span>{program.classSize}</span>
                </div>
              </div>

              <span className="pill-highlight rounded-xl px-3 py-1.5 text-xs font-extrabold">
                Tư vấn 1:1
              </span>
            </div>

            <a
              href="#dang-ky"
              className="btn-cta mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold"
            >
              <span>Để lại thông tin nhận tư vấn chi tiết</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

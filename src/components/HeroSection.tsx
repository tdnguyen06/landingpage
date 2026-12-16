import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  Cpu,
  Laptop,
  Layers,
  Play,
  Radio,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Wifi,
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

function AiHeroVisual({ program }: { program: ProgramData }) {
  const [hoveredStageIndex, setHoveredStageIndex] = useState<number | null>(null);
  const barCount = Math.min(Math.max(program.roadmap.length, 6), 8);
  const inspectedStage =
    hoveredStageIndex !== null
      ? program.roadmap[hoveredStageIndex]
      : program.roadmap[program.roadmap.length - 1];

  return (
    <div className="surface-card relative rounded-3xl p-5 shadow-2xl sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="pill-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              AI5 Pipeline Dashboard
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

      <div className="surface-elevated mt-4 rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[var(--text-secondary)]">
            {program.roadmapTitle}
          </span>
          <span className="text-highlight font-semibold">Di chuột vào cột</span>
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
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {program.techStack.slice(0, 3).map((tech, idx) => (
          <div key={tech} className="surface-elevated rounded-xl p-2.5 text-center">
            <div className={`truncate text-xs font-bold ${idx === 0 ? 'text-highlight' : 'text-accent'}`}>
              {tech}
            </div>
            <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">Trọng tâm</div>
          </div>
        ))}
      </div>

      <div className="surface-elevated mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5 text-xs">
        <div className="space-y-1">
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
        <span className="pill-highlight rounded-xl px-3 py-1.5 font-extrabold">Fresher → Junior</span>
      </div>
    </div>
  );
}

function MobileHeroVisual({ program }: { program: ProgramData }) {
  const [selectedStageIdx, setSelectedStageIdx] = useState(5);
  const currentStage = program.roadmap[selectedStageIdx] ?? program.roadmap[0];

  return (
    <div className="relative mx-auto max-w-[340px]">
      {/* Decorative gradient halo behind phone */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[3rem] opacity-30 blur-2xl"
        style={{
          background: 'linear-gradient(135deg, var(--cta-from), var(--cta-to))',
        }}
      />

      {/* Smartphone Mockup Frame */}
      <div className="relative rounded-[2.75rem] border-[6px] border-slate-900 bg-[var(--bg-surface)] p-4 shadow-2xl dark:border-slate-700">
        {/* Dynamic Island Notch */}
        <div className="mx-auto mb-4 flex h-5 w-24 items-center justify-center rounded-full bg-slate-900">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
        </div>

        {/* Simulated App Header */}
        <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 p-4 text-white shadow-lg">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider opacity-85">
              React Native • TypeScript
            </div>
            <div className="mt-0.5 text-sm font-extrabold">App Thương Mại Thật</div>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
            <Smartphone className="h-5 w-5" />
          </div>
        </div>

        {/* Simulated AI Automation Widget inside App */}
        <div className="surface-elevated mt-3 rounded-2xl p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
            <Bot className="text-accent h-4 w-4" />
            <span>AI Automation tích hợp trong App</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            “Chatbot, gợi ý nội dung &amp; báo cáo thông minh chạy mượt trên cả iOS và Android.”
          </p>
        </div>

        {/* Interactive 8-Stage Pills inside Phone */}
        <div className="mt-3">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-[var(--text-muted)]">
            <span>Lộ trình 8 giai đoạn</span>
            <span className="text-highlight font-bold">40 buổi chính</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {program.roadmap.map((stage, idx) => (
              <button
                key={stage.order}
                type="button"
                onClick={() => setSelectedStageIdx(idx)}
                className={`cursor-pointer rounded-xl py-1.5 font-mono-tech text-xs font-bold transition ${
                  idx === selectedStageIdx
                    ? 'btn-cta'
                    : 'surface-elevated text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                GĐ {stage.order}
              </button>
            ))}
          </div>

          <div className="surface-elevated mt-2.5 rounded-2xl p-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[var(--text-primary)]">
                Giai đoạn {currentStage.order}
              </span>
              {currentStage.duration && (
                <span className="pill-highlight rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-bold">
                  {currentStage.duration}
                </span>
              )}
            </div>
            <div className="text-accent mt-1 font-bold">{currentStage.title}</div>
          </div>
        </div>

        {/* Store Launch Status Footer */}
        <div className="mt-3 flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-[11px] font-bold">
          <span className="text-[var(--text-primary)]">Google Play &amp; App Store</span>
          <span className="pill-accent rounded-full px-2 py-0.5 text-[10px]">Release Ready</span>
        </div>
      </div>
    </div>
  );
}

function EmbeddedHeroVisual({ program }: { program: ProgramData }) {
  const [selectedModIdx, setSelectedModIdx] = useState(0);
  const activeMod = program.roadmap[selectedModIdx] ?? program.roadmap[0];

  return (
    <div className="surface-card overflow-hidden rounded-xl shadow-2xl">
      {/* Hardware Terminal Titlebar */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="text-highlight h-4 w-4" />
          <span className="font-mono-tech text-xs font-bold text-[var(--text-primary)]">
            ai5-firmware-lab :: STM32 + ESP32
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
      </div>

      <div className="p-5">
        {/* Live Telemetry Log */}
        <div className="font-mono-tech space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-black/45 p-3.5 text-[11px] leading-relaxed text-zinc-200">
          <div className="flex items-center justify-between text-zinc-400">
            <span>$ flash --target=stm32f4 --verify=hw</span>
            <span className="inline-flex items-center gap-1 text-cyan-400">
              <Wifi className="h-3 w-3" /> IoT LIVE
            </span>
          </div>
          <div>
            <span className="text-emerald-400">[OK]</span> C Firmware &amp; Peripheral Drivers initialized
          </div>
          <div>
            <span className="text-cyan-400">[RTOS]</span> FreeRTOS Scheduler active (real-time tasks)
          </div>
          <div>
            <span className="text-orange-400">[AI-DRIVER]</span> Datasheet analyzer &amp; HW debug ready
          </div>
        </div>

        {/* Interactive Hardware Module Selector */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-mono-tech font-bold uppercase text-[var(--text-muted)]">
              2 Giai đoạn • 6 Học phần
            </span>
            <span className="text-highlight font-mono-tech font-bold">{program.duration}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {program.roadmap.map((mod, idx) => (
              <button
                key={mod.order}
                type="button"
                onClick={() => setSelectedModIdx(idx)}
                className={`cursor-pointer rounded-lg border px-2.5 py-2 text-left font-mono-tech text-[11px] font-bold transition ${
                  idx === selectedModIdx
                    ? 'pill-highlight'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="text-[10px] opacity-75">MOD 0{mod.order}</div>
                <div className="truncate">{mod.title}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Module Telemetry Readout */}
        <div className="surface-elevated mt-3 rounded-lg p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-accent font-mono-tech font-bold">
              {activeMod.phase ?? `Học phần ${activeMod.order}`}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)]">
              <Radio className="text-highlight h-3.5 w-3.5" />
              Kit thật
            </span>
          </div>
          <div className="mt-1 text-sm font-extrabold text-[var(--text-primary)]">
            {activeMod.order}. {activeMod.title}
          </div>
          {activeMod.description && (
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{activeMod.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ program, onOpenRegisterModal }: HeroSectionProps) {
  const ActiveIcon = PROGRAM_ICONS[program.id] ?? Layers;
  const isMobile = program.themeVariant === 'indigo';
  const isEmbedded = program.themeVariant === 'teal';

  return (
    <section
      id="top"
      className={`hero-glow relative overflow-hidden border-b border-[var(--border-subtle)] ${
        isMobile ? 'dot-pattern' : 'grid-pattern'
      }`}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-20">
        {/* Left Column (moves to right on desktop for Embedded & IoT for distinct silhouette) */}
        <div className={`lg:col-span-7 ${isEmbedded ? 'lg:order-2' : 'lg:order-1'}`}>
          <div
            className={`pill-highlight mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${
              isEmbedded ? 'rounded-lg font-mono-tech' : 'rounded-full'
            }`}
          >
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
              className={`btn-cta inline-flex cursor-pointer items-center gap-2 px-6 py-3.5 text-sm font-extrabold ${
                isEmbedded ? 'rounded-lg' : 'rounded-xl'
              }`}
            >
              <span>Đăng ký nhận tư vấn lộ trình</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#lo-trinh"
              className={`inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:brightness-110 ${
                isEmbedded ? 'rounded-lg' : 'rounded-xl'
              }`}
            >
              <Play className="text-accent h-4 w-4" />
              <span>Xem lộ trình đào tạo</span>
            </a>
          </div>

          {/* Key Program Metrics Box */}
          <div
            className={`surface-card mt-8 grid grid-cols-2 gap-3 p-4 sm:grid-cols-4 ${
              isEmbedded ? 'rounded-xl' : 'rounded-2xl'
            }`}
          >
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
              <div className="text-highlight mt-1 text-xs font-extrabold">Hỗ trợ 1:1 trực tiếp</div>
            </div>
          </div>
        </div>

        {/* Right Column — Bespoke Visual per Program */}
        <div className={`lg:col-span-5 ${isEmbedded ? 'lg:order-1' : 'lg:order-2'}`}>
          {isMobile ? (
            <MobileHeroVisual program={program} />
          ) : isEmbedded ? (
            <EmbeddedHeroVisual program={program} />
          ) : (
            <AiHeroVisual program={program} />
          )}
        </div>
      </div>
    </section>
  );
}

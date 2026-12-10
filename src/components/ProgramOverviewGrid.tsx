import { ArrowDownRight, Clock, Cpu, Layers, Smartphone, Sparkles, Users } from 'lucide-react';
import type { ProgramData } from '../types/program';
import { UnavailableBadge } from './UnavailableBadge';

interface ProgramOverviewGridProps {
  programs: ProgramData[];
  unavailableLabel: string;
  onSelectProgram: (id: string) => void;
}

const ICONS: Record<string, typeof Sparkles> = {
  'ai-engineer-360': Sparkles,
  'ai-mobile-app-engineer-pro': Smartphone,
  'embedded-iot-engineer': Cpu,
};

export function ProgramOverviewGrid({
  programs,
  unavailableLabel,
  onSelectProgram,
}: ProgramOverviewGridProps) {
  return (
    <section id="tong-quan" className="border-b border-[var(--border-subtle)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
            <Layers className="h-3.5 w-3.5" />
            Tổng quan 3 chương trình
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Chọn lộ trình đúng với <span className="text-amber-600 dark:text-amber-400">mục tiêu kỹ sư</span> của bạn
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Mỗi chương trình có giáo trình, thời lượng, đặc quyền và định hướng nghề nghiệp độc lập.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {programs.map((program) => {
            const Icon = ICONS[program.id] ?? Layers;
            return (
              <article
                key={program.id}
                className="surface-card flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-[0_18px_40px_-15px_rgba(34,197,94,0.25)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                      <Icon className="h-3.5 w-3.5" />
                      {program.brandBadge}
                    </span>
                    <span className="font-mono-tech rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
                      {program.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {program.name}
                  </h3>
                  {program.subtitle && (
                    <p className="mt-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {program.subtitle}
                    </p>
                  )}

                  <p className="mt-2.5 text-sm font-semibold text-amber-600 dark:text-amber-300">
                    “{program.slogan}”
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {program.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {program.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <div className="space-y-2 text-xs text-[var(--text-secondary)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                        <Users className="h-3.5 w-3.5 text-emerald-500" />
                        Quy mô lớp
                      </span>
                      <span className="font-semibold text-[var(--text-primary)] text-right">
                        {program.classSize}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                        <Clock className="h-3.5 w-3.5 text-emerald-500" />
                        Hình thức học
                      </span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-300 text-right">
                        {program.learningFormat}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                        <Clock className="h-3.5 w-3.5 text-emerald-500" />
                        Học phí
                      </span>
                      {program.pricing.discountedFee ? (
                        <div className="text-right">
                          <span className="mr-1.5 text-[11px] line-through text-[var(--text-muted)]">
                            {program.pricing.originalFee}
                          </span>
                          <span className="font-bold text-amber-600 dark:text-amber-300">
                            {program.pricing.discountedFee}
                          </span>
                        </div>
                      ) : (
                        <UnavailableBadge label={unavailableLabel} compact />
                      )}
                    </div>
                  </div>

                  <a
                    href={`#${program.id}`}
                    onClick={() => onSelectProgram(program.id)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/45 bg-amber-400/10 py-2.5 text-xs font-bold text-amber-700 dark:text-amber-300 transition hover:bg-amber-400 hover:text-emerald-950"
                  >
                    <span>Xem chi tiết lộ trình</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

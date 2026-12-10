import {
  Award,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Handshake,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import type { ProgramData, RoadmapStage } from '../types/program';
import { UnavailableBadge } from './UnavailableBadge';

interface ProgramDetailSectionProps {
  program: ProgramData;
  index: number;
  unavailableLabel: string;
  onOpenRegisterModal: (programId: string) => void;
}

function groupStagesByPhase(stages: RoadmapStage[]) {
  const hasPhases = stages.some((s) => Boolean(s.phase));
  if (!hasPhases) {
    return [{ phase: null as string | null, items: stages }];
  }
  const groups: Array<{ phase: string | null; items: RoadmapStage[] }> = [];
  for (const stage of stages) {
    const phaseName = stage.phase ?? null;
    const existing = groups.find((g) => g.phase === phaseName);
    if (existing) {
      existing.items.push(stage);
    } else {
      groups.push({ phase: phaseName, items: [stage] });
    }
  }
  return groups;
}

export function ProgramDetailSection({
  program,
  index,
  unavailableLabel,
  onOpenRegisterModal,
}: ProgramDetailSectionProps) {
  const [copiedKeyword, setCopiedKeyword] = useState(false);
  const stageGroups = groupStagesByPhase(program.roadmap);

  function handleCopyKeyword(keyword: string) {
    navigator.clipboard?.writeText(keyword);
    setCopiedKeyword(true);
    setTimeout(() => setCopiedKeyword(false), 1800);
  }

  return (
    <section
      id={program.id}
      className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Program Hero Banner (mirroring the 3 posters' header structure) */}
        <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
              <span className="font-mono-tech">0{index + 1}</span>
              <span>•</span>
              <span>{program.brand}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
                <Clock className="h-3.5 w-3.5" />
                Thời gian: {program.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                <Users className="h-3.5 w-3.5 text-emerald-500" />
                {program.classSize}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                Hình thức: {program.learningFormat}
              </span>
            </div>
          </div>

          <div className="mt-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-amber-600 dark:text-amber-400 sm:text-4xl">
              {program.name}
            </h2>
            {program.subtitle && (
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {program.subtitle}
              </p>
            )}
            <p className="mt-3 inline-block rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-bold text-emerald-700 dark:text-emerald-300 sm:text-base">
              {program.slogan}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {program.description}
            </p>
          </div>

          {/* Messaging strip if present (Mobile App Pro) */}
          {program.messaging.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {program.messaging.map((msg) => (
                <span
                  key={msg}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-bold text-amber-700 dark:text-amber-300"
                >
                  <Rocket className="h-3.5 w-3.5" />
                  {msg}
                </span>
              ))}
            </div>
          )}

          {/* Tech Stack Strip (like the posters' skill/tech bar) */}
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Kỹ năng &amp; Công nghệ trọng tâm
            </div>
            <div className="flex flex-wrap gap-2">
              {program.techStack.map((item) => (
                <span
                  key={item}
                  className="font-mono-tech rounded-xl border border-emerald-500/25 bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Poster-Inspired Grid: Roadmap (Left) + Privileges (Right) */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Curriculum / Roadmap */}
          <div className="surface-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-7 sm:p-7">
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                    {program.roadmapTitle}
                  </h3>
                  {program.totalSessions && (
                    <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {program.totalSessions}
                    </p>
                  )}
                </div>
              </div>
              <span className="font-mono-tech rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                {program.roadmap.length} học phần
              </span>
            </div>

            <div className="space-y-6">
              {stageGroups.map((group, gIdx) => (
                <div key={group.phase ?? gIdx} className="space-y-3">
                  {group.phase && (
                    <div className="inline-flex items-center gap-2 rounded-lg border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                      {group.phase}
                    </div>
                  )}

                  <div className="space-y-3">
                    {group.items.map((stage) => (
                      <div
                        key={stage.order}
                        className="surface-elevated flex items-start gap-3.5 rounded-2xl p-4 transition hover:border-emerald-400/45"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 font-mono-tech text-sm font-extrabold text-white shadow">
                          {stage.order}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                              {stage.title}
                            </h4>
                            {stage.duration && (
                              <span className="font-mono-tech shrink-0 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                                {stage.duration}
                              </span>
                            )}
                          </div>
                          {stage.description && (
                            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                              {stage.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {program.roadmapTotalNote && (
              <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {program.roadmapTotalNote}
              </div>
            )}
            </div>

            {program.capstone ? (
              <div className="mt-5 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  <Star className="h-4 w-4 fill-current" />
                  <span>Đồ án cuối khóa</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  {program.capstone.note}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {program.capstone.description}
                </p>
              </div>
            ) : (
              <div className="surface-elevated mt-5 rounded-2xl p-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                  Định hướng đào tạo thực hành
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {program.orientation.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Student Privileges */}
          <div className="surface-card rounded-3xl p-6 lg:col-span-5 sm:p-7">
            <div className="mb-6 flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-500">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                  {program.privilegesTitle}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {program.privileges.length} quyền lợi dành riêng cho học viên
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {program.privileges.map((priv, pIdx) => (
                <div
                  key={pIdx}
                  className="surface-elevated rounded-2xl p-3.5 transition hover:border-amber-400/40"
                >
                  <div className="flex items-start gap-2.5">
                    <Star className="mt-0.5 h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-[var(--text-primary)]">
                        {priv.title}
                      </div>
                      {priv.details.length > 0 && (
                        <ul className="mt-1.5 space-y-1 text-xs text-[var(--text-secondary)]">
                          {priv.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-1.5">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits / Course Highlights Grid (when available) */}
        {program.benefits.length > 0 && program.benefitsTitle && (
          <div className="mt-8">
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              <h3 className="text-lg font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                {program.benefitsTitle}
              </h3>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {program.benefits.map((group) => (
                <div key={group.title} className="surface-card rounded-2xl p-5">
                  <h4 className="text-sm font-extrabold text-amber-600 dark:text-amber-300">
                    {group.title}
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom 3-Card Summary: Tuition/Schedule | Career Outcomes | Official Enrollment */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Card 1: Course Info & Tuition */}
          <div className="surface-card rounded-3xl p-6">
            <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
              <Calendar className="h-4 w-4 text-emerald-500" />
              <span>Thông tin khóa học &amp; Học phí</span>
            </div>

            <dl className="mt-4 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">Quy mô lớp</dt>
                <dd className="font-semibold text-right text-[var(--text-primary)]">
                  {program.classSize}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">Hình thức học</dt>
                <dd className="font-bold text-right text-emerald-600 dark:text-emerald-300">
                  {program.learningFormat}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">Thời gian đào tạo</dt>
                <dd className="font-semibold text-right text-[var(--text-primary)]">
                  {program.duration}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">Tổng số buổi học</dt>
                <dd className="text-right">
                  {program.totalSessions ? (
                    <span className="font-semibold text-[var(--text-primary)]">
                      {program.totalSessions}
                    </span>
                  ) : (
                    <UnavailableBadge label={unavailableLabel} compact />
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">Học phí gốc</dt>
                <dd className="text-right">
                  {program.pricing.originalFee ? (
                    <span className="font-semibold line-through text-[var(--text-muted)]">
                      {program.pricing.originalFee}
                    </span>
                  ) : (
                    <UnavailableBadge label={unavailableLabel} compact />
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">Học phí ưu đãi</dt>
                <dd className="text-right">
                  {program.pricing.discountedFee ? (
                    <span className="font-extrabold text-amber-600 dark:text-amber-300">
                      {program.pricing.discountedFee}
                    </span>
                  ) : (
                    <UnavailableBadge label={unavailableLabel} compact />
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                <dt className="text-[var(--text-muted)]">Thời hạn ưu đãi</dt>
                <dd className="text-right">
                  {program.pricing.promoDeadline ? (
                    <span className="font-semibold text-emerald-600 dark:text-emerald-300">
                      {program.pricing.promoDeadline}
                    </span>
                  ) : (
                    <UnavailableBadge label={unavailableLabel} compact />
                  )}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[var(--text-muted)]">Lịch khai giảng</dt>
                <dd className="text-right">
                  {program.enrollment.schedule ? (
                    <span className="font-semibold text-[var(--text-primary)]">
                      {program.enrollment.schedule}
                    </span>
                  ) : (
                    <UnavailableBadge label={unavailableLabel} compact />
                  )}
                </dd>
              </div>
            </dl>

            {!program.pricing.discountedFee && (
              <p className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                Học phí và lịch khai giảng chưa được công bố công khai; nhấn giữ chỗ hoặc nhắn từ khóa để nhận thông tin chính thức.
              </p>
            )}
          </div>

          {/* Card 2: Career Outcomes */}
          <div className="surface-card flex flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                <Briefcase className="h-4 w-4 text-emerald-500" />
                <span>Định hướng nghề nghiệp &amp; Đầu ra</span>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Vị trí mục tiêu
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {program.outcomes.roles.map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Năng lực đầu ra
                </div>
                <div className="mt-1.5">
                  {program.outcomes.outputLevel ? (
                    <p className="text-sm font-bold text-amber-600 dark:text-amber-300">
                      {program.outcomes.outputLevel}
                    </p>
                  ) : (
                    <UnavailableBadge label={unavailableLabel} compact />
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]">
                <Handshake className="h-4 w-4 text-amber-500" />
                <span>Cam kết giới thiệu việc làm</span>
              </div>
              <div className="mt-1.5">
                {program.outcomes.jobPlacementCommitment ? (
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {program.outcomes.jobPlacementCommitment}
                  </p>
                ) : (
                  <UnavailableBadge label={unavailableLabel} compact />
                )}
              </div>
            </div>
          </div>

          {/* Card 3: Official Enrollment Info */}
          <div className="surface-card flex flex-col justify-between rounded-3xl border-amber-400/35 p-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                <MessageSquare className="h-4 w-4 text-amber-500" />
                <span>Thông tin đăng ký chính thức</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {program.enrollment.instruction}
              </p>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs">
                  <span className="text-[var(--text-muted)]">Từ khóa tư vấn</span>
                  {program.enrollment.keyword ? (
                    <button
                      type="button"
                      onClick={() => handleCopyKeyword(program.enrollment.keyword!)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-amber-400/15 px-2.5 py-1 font-mono-tech font-bold text-amber-700 dark:text-amber-300 transition hover:bg-amber-400/25"
                    >
                      <span>{program.enrollment.keyword}</span>
                      {copiedKeyword ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  ) : (
                    <UnavailableBadge label={unavailableLabel} compact />
                  )}
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs">
                  <span className="text-[var(--text-muted)]">Điều kiện đầu vào</span>
                  {program.enrollment.conditions ? (
                    <span className="font-semibold text-[var(--text-primary)]">
                      {program.enrollment.conditions}
                    </span>
                  ) : (
                    <UnavailableBadge label={unavailableLabel} compact />
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={program.enrollment.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold"
              >
                <span>Đăng ký tại {program.enrollment.websiteLabel}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenRegisterModal(program.id)}
                className="cursor-pointer rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-emerald-400"
              >
                Giữ chỗ lớp khai giảng ({program.learningFormat})
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

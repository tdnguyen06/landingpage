import {
  Award,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Handshake,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import type { ProgramData, RoadmapStage } from '../types/program';
import { UnavailableBadge } from './UnavailableBadge';

interface ProgramDetailSectionProps {
  program: ProgramData;
  onOpenRegisterModal: () => void;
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
  onOpenRegisterModal,
}: ProgramDetailSectionProps) {
  const [copiedKeyword, setCopiedKeyword] = useState(false);
  const stageGroups = groupStagesByPhase(program.roadmap);
  const unavailableLabel = program.unavailableLabel;

  function handleCopyKeyword(keyword: string) {
    navigator.clipboard?.writeText(keyword);
    setCopiedKeyword(true);
    setTimeout(() => setCopiedKeyword(false), 1800);
  }

  return (
    <>
      {/* Tech Stack Ribbon */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
            Kỹ năng &amp; Công nghệ đào tạo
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
      </section>

      {/* Section 1: Roadmap */}
      <section
        id="lo-trinh"
        className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                <GraduationCap className="h-3.5 w-3.5" />
                Giáo trình chuẩn hóa
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {program.roadmapTitle}
              </h2>
              {program.totalSessions && (
                <p className="mt-2 text-sm font-semibold text-amber-600 dark:text-amber-300">
                  {program.totalSessions}
                </p>
              )}
            </div>
            <span className="font-mono-tech rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              {program.roadmap.length} giai đoạn / học phần • {program.duration}
            </span>
          </div>

          <div className="space-y-8">
            {stageGroups.map((group, gIdx) => (
              <div key={group.phase ?? gIdx}>
                {group.phase && (
                  <div className="mb-4 inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    {group.phase}
                  </div>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                  {group.items.map((stage) => (
                    <div
                      key={stage.order}
                      className="surface-card flex items-start gap-4 rounded-2xl p-5 transition hover:border-emerald-400/45"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 font-mono-tech text-sm font-extrabold text-white shadow">
                        {stage.order}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                            {stage.title}
                          </h3>
                          {stage.duration && (
                            <span className="font-mono-tech shrink-0 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                              {stage.duration}
                            </span>
                          )}
                        </div>
                        {stage.description && (
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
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
            <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-700 dark:text-emerald-300 sm:text-sm">
              {program.roadmapTotalNote}
            </div>
          )}

          {program.capstone && (
            <div className="mt-6 rounded-3xl border border-amber-400/40 bg-amber-400/10 p-6">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                <Star className="h-4 w-4 fill-current" />
                <span>Đồ án cuối khóa</span>
              </div>
              <p className="mt-2 text-sm font-bold text-[var(--text-primary)]">
                {program.capstone.note}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {program.capstone.description}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Section 2: Student Privileges */}
      <section
        id="dac-quyen"
        className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Award className="h-3.5 w-3.5" />
              Quyền lợi chính thức
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {program.privilegesTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {program.privileges.length} đặc quyền dành riêng cho học viên {program.name}.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {program.privileges.map((priv, pIdx) => (
              <div
                key={pIdx}
                className="surface-card rounded-2xl p-5 transition hover:border-amber-400/40"
              >
                <div className="flex items-start gap-3">
                  <Star className="mt-0.5 h-5 w-5 shrink-0 fill-amber-400 text-amber-400" />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {priv.title}
                    </h3>
                    {priv.details.length > 0 && (
                      <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                        {priv.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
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
      </section>

      {/* Section 3: Benefits / Highlights OR Messaging */}
      {(program.benefits.length > 0 || program.messaging.length > 0) && (
        <section
          id="loi-ich"
          className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            {program.benefits.length > 0 && program.benefitsTitle ? (
              <>
                <div className="mb-10 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Giá trị cốt lõi
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                    {program.benefitsTitle}
                  </h2>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {program.benefits.map((group) => (
                    <div key={group.title} className="surface-card rounded-3xl p-6">
                      <h3 className="text-base font-extrabold text-amber-600 dark:text-amber-300">
                        {group.title}
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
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
              </>
            ) : (
              <>
                <div className="mb-10 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    <Rocket className="h-3.5 w-3.5" />
                    Thông điệp đào tạo
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                    Định hướng sản phẩm thực tế
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {program.messaging.map((msg, idx) => (
                    <div key={msg} className="surface-card rounded-2xl p-6">
                      <div className="font-mono-tech text-xs font-extrabold text-emerald-500">
                        0{idx + 1}
                      </div>
                      <p className="mt-2 text-base font-extrabold text-[var(--text-primary)]">
                        {msg}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* Section 4: Course Info, Tuition, Career Outcomes & Official Enrollment */}
      <section
        id="thong-tin"
        className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
              <Calendar className="h-3.5 w-3.5" />
              Thông tin tuyển sinh
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Học phí, Đầu ra &amp; Đăng ký chính thức
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Card 1: Course Info & Tuition */}
            <div className="surface-card rounded-3xl p-6">
              <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                <Calendar className="h-4 w-4 text-emerald-500" />
                <span>Thông tin khóa học &amp; Học phí</span>
              </div>

              <dl className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                  <dt className="text-[var(--text-muted)]">Quy mô lớp</dt>
                  <dd className="text-right font-semibold text-[var(--text-primary)]">
                    {program.classSize}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                  <dt className="text-[var(--text-muted)]">Hình thức học</dt>
                  <dd className="text-right font-bold text-emerald-600 dark:text-emerald-300">
                    {program.learningFormat}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
                  <dt className="text-[var(--text-muted)]">Thời gian đào tạo</dt>
                  <dd className="text-right font-semibold text-[var(--text-primary)]">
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

                <div className="mt-5">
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

              <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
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
                <button
                  type="button"
                  onClick={onOpenRegisterModal}
                  className="btn-gold cursor-pointer rounded-xl px-4 py-3 text-sm font-extrabold"
                >
                  Giữ chỗ lớp khai giảng ({program.learningFormat})
                </button>
                <a
                  href={program.enrollment.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-emerald-400"
                >
                  <span>Truy cập {program.enrollment.websiteLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

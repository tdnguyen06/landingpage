import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Handshake,
  Laptop,
  MessageCircle,
  MessageSquareQuote,
  Phone,
  Rocket,
  ShieldCheck,
  Star,
  Terminal,
  X,
  ZoomIn,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { ProgramData, RoadmapStage } from '../types/program';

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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

const AI_LEVEL_OPTIONS = [
  'Bắt đầu từ số 0',
  'Đã biết lập trình cơ bản',
  'Đang đi làm CNTT / Dữ liệu',
];

const MOBILE_GOAL_OPTIONS = [
  'Xin việc Fresher Mobile App Developer',
  'Tự xây app thật cho dự án / startup',
  'Dev Web chuyển sang React Native',
];

const MOBILE_PLATFORM_OPTIONS = ['iOS (App Store)', 'Android (Google Play)', 'Cả iOS & Android'];

const EMBEDDED_BG_OPTIONS = [
  'Sinh viên Điện – Điện tử / Tự động hóa',
  'Đang đi làm kỹ thuật',
  'Chuyển từ phần mềm sang nhúng',
];

const EMBEDDED_PROJECT_OPTIONS = [
  'Hệ thống giám sát môi trường',
  'Điều khiển thiết bị từ xa',
  'Gateway thu thập dữ liệu IoT',
];

export function ProgramDetailSection({ program }: ProgramDetailSectionProps) {
  const [copiedKeyword, setCopiedKeyword] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  // Form states tailored per course
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [aiLevel, setAiLevel] = useState(AI_LEVEL_OPTIONS[0]);
  const [aiRole, setAiRole] = useState(program.outcomes.roles[0] ?? 'AI Application Developer');
  const [mobileGoal, setMobileGoal] = useState(MOBILE_GOAL_OPTIONS[0]);
  const [mobilePlatform, setMobilePlatform] = useState(MOBILE_PLATFORM_OPTIONS[2]);
  const [embeddedBg, setEmbeddedBg] = useState(EMBEDDED_BG_OPTIONS[0]);
  const [embeddedProject, setEmbeddedProject] = useState(EMBEDDED_PROJECT_OPTIONS[0]);

  const [formError, setFormError] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<{
    fullName: string;
    phone: string;
    summary: string;
  } | null>(null);

  const stageGroups = groupStagesByPhase(program.roadmap);
  const isMobile = program.themeVariant === 'indigo';
  const isEmbedded = program.themeVariant === 'teal';
  const cardRadius = isEmbedded ? 'rounded-xl' : 'rounded-3xl';

  function handleCopyKeyword(keyword: string) {
    navigator.clipboard?.writeText(keyword);
    setCopiedKeyword(true);
    setTimeout(() => setCopiedKeyword(false), 1800);
  }

  function handleInlineSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const normalizedPhone = phone.replace(/[\s.-]/g, '');

    if (trimmedName.length < 2) {
      setFormError('Vui lòng nhập họ và tên đầy đủ.');
      return;
    }
    if (!/^0\d{9}$/.test(normalizedPhone)) {
      setFormError('Vui lòng nhập số điện thoại / Zalo hợp lệ (10 chữ số, bắt đầu bằng số 0).');
      return;
    }

    const summary = isMobile
      ? `${mobileGoal} • ${mobilePlatform}`
      : isEmbedded
        ? `${embeddedBg} • ${embeddedProject}`
        : `${aiLevel} • ${aiRole}`;

    setFormError(null);
    setSubmittedLead({
      fullName: trimmedName,
      phone: normalizedPhone,
      summary,
    });
  }

  function renderSuccessCard() {
    if (!submittedLead) return null;
    return (
      <div className="mt-6 space-y-4">
        <div className="pill-accent rounded-2xl p-5">
          <div className="flex items-center gap-2 text-sm font-extrabold">
            <CheckCircle2 className="h-5 w-5" />
            <span>Đã ghi nhận thông tin tư vấn</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Cảm ơn <strong className="text-[var(--text-primary)]">{submittedLead.fullName}</strong> (
            {submittedLead.phone}). Tư vấn viên sẽ liên hệ tư vấn khóa{' '}
            <strong className="text-[var(--text-primary)]">{program.name}</strong> theo nhu cầu:{' '}
            <strong className="text-[var(--text-primary)]">{submittedLead.summary}</strong>.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <a
            href={program.contact.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#0068FF] py-3 text-xs font-extrabold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Nhắn Zalo ngay</span>
          </a>
          <a
            href={program.enrollment.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-3 text-xs font-bold text-[var(--text-primary)]"
          >
            <span>Mở {program.enrollment.websiteLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedLead(null);
            setFullName('');
            setPhone('');
            setNote('');
          }}
          className="w-full cursor-pointer text-center text-xs font-semibold text-[var(--text-muted)] underline"
        >
          Gửi thông tin khác
        </button>
      </div>
    );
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
                className="font-mono-tech rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1: Roadmap — 3 Distinct Layouts per Course */}
      <section
        id="lo-trinh"
        className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="pill-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                <GraduationCap className="h-3.5 w-3.5" />
                Giáo trình chuẩn hóa
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {program.roadmapTitle}
              </h2>
              {program.totalSessions && (
                <p className="text-highlight mt-2 text-sm font-semibold">
                  {program.totalSessions}
                </p>
              )}
            </div>
            <span className="pill-accent font-mono-tech rounded-full px-4 py-1.5 text-xs font-bold">
              {program.roadmap.length} giai đoạn / học phần • {program.duration}
            </span>
          </div>

          {isMobile ? (
            <div className="relative mx-auto max-w-4xl space-y-4 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-violet-500 before:to-pink-500 sm:before:left-6">
              {program.roadmap.map((stage) => (
                <div key={stage.order} className="relative pl-14 sm:pl-16">
                  <div className="btn-cta absolute top-4 left-1 flex h-9 w-9 items-center justify-center rounded-full font-mono-tech text-xs font-extrabold sm:left-2">
                    0{stage.order}
                  </div>
                  <div className="surface-card rounded-2xl p-5 shadow-sm transition hover:border-[var(--border-strong)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                        Giai đoạn {stage.order}: {stage.title}
                      </h3>
                      {stage.duration && (
                        <span className="pill-highlight font-mono-tech shrink-0 rounded-full px-3 py-1 text-xs font-bold">
                          {stage.duration}
                        </span>
                      )}
                    </div>
                    {stage.description && (
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {stage.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : isEmbedded ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {stageGroups.map((group, gIdx) => (
                <div key={group.phase ?? gIdx} className="surface-card rounded-xl p-6">
                  <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                    <span className="pill-highlight rounded-lg px-3.5 py-1.5 font-mono-tech text-xs font-extrabold uppercase tracking-wider">
                      {group.phase ?? `Giai đoạn ${gIdx + 1}`}
                    </span>
                    <span className="font-mono-tech text-xs font-bold text-[var(--text-muted)]">
                      {group.items.length} học phần
                    </span>
                  </div>
                  <div className="space-y-3.5">
                    {group.items.map((stage) => (
                      <div
                        key={stage.order}
                        className="surface-elevated flex items-start gap-3.5 rounded-xl p-4 transition hover:border-[var(--border-strong)]"
                      >
                        <div className="bar-top flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono-tech text-xs font-extrabold text-white">
                          0{stage.order}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-extrabold text-[var(--text-primary)] sm:text-base">
                            {stage.title}
                          </h3>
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
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {program.roadmap.map((stage) => (
                <div
                  key={stage.order}
                  className="surface-card group flex flex-col justify-between rounded-3xl p-5 transition hover:-translate-y-1 hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="bar-base flex h-10 w-10 items-center justify-center rounded-2xl font-mono-tech text-sm font-extrabold text-white shadow">
                      0{stage.order}
                    </span>
                    <span className="font-mono-tech text-[11px] font-bold text-[var(--text-muted)]">
                      GIAI ĐOẠN {stage.order}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-extrabold text-[var(--text-primary)]">
                    {stage.title}
                  </h3>
                </div>
              ))}
            </div>
          )}

          {program.roadmapTotalNote && (
            <div className="pill-accent mt-6 rounded-xl px-4 py-3 text-xs font-bold sm:text-sm">
              {program.roadmapTotalNote}
            </div>
          )}

          {program.capstone && (
            <div className="pill-highlight mt-6 rounded-3xl p-6">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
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

      {/* Section 2: Student Privileges — Distinct Layouts per Course */}
      <section
        id="dac-quyen"
        className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <span className="pill-highlight inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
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

          {isMobile ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {program.privileges.map((priv, pIdx) => (
                <div
                  key={pIdx}
                  className="surface-card flex flex-col rounded-3xl p-5 shadow-sm transition hover:-translate-y-1 hover:border-[var(--border-strong)]"
                >
                  <div className="text-highlight font-mono-tech text-xs font-extrabold">
                    0{pIdx + 1}
                  </div>
                  <h3 className="mt-2 text-sm font-extrabold text-[var(--text-primary)]">
                    {priv.title}
                  </h3>
                  {priv.details.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      {priv.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-1.5">
                          <Check className="text-accent mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ) : isEmbedded ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {program.privileges.map((priv, pIdx) => (
                <div
                  key={pIdx}
                  className="surface-card rounded-xl p-5 transition hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="pill-accent rounded-md px-2 py-0.5 font-mono-tech text-[10px] font-extrabold">
                      SPEC 0{pIdx + 1}
                    </span>
                    <Star className="text-highlight h-4 w-4 fill-current" />
                  </div>
                  <p className="mt-3 text-sm font-bold leading-snug text-[var(--text-primary)]">
                    {priv.title}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="surface-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-4">
                <div>
                  <span className="pill-accent inline-flex rounded-full px-3 py-1 text-xs font-bold">
                    AI5 Exclusive
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-[var(--text-primary)]">
                    Đồng hành sát sao suốt 12 tháng đào tạo
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Lớp nhỏ tối đa 6 học viên, hỗ trợ giải đáp 24/7, ghi hình 100% buổi học và cập nhật kiến thức cùng khóa sau không giới hạn.
                  </p>
                </div>
                <div className="surface-elevated mt-6 rounded-2xl p-4 text-xs">
                  <div className="text-highlight font-extrabold">Chuyên gia IBM, SK, NVIDIA</div>
                  <div className="mt-1 text-[var(--text-secondary)]">
                    Trên 8 năm kinh nghiệm AI &amp; dữ liệu, tiếp cận tài liệu kỹ thuật chính thức từ NVIDIA.
                  </div>
                </div>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
                {program.privileges.map((priv, pIdx) => (
                  <div
                    key={pIdx}
                    className="surface-card flex items-start gap-3 rounded-2xl p-4 transition hover:border-[var(--border-strong)]"
                  >
                    <Star className="text-highlight mt-0.5 h-4 w-4 shrink-0 fill-current" />
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {priv.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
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
                  <span className="pill-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Giá trị cốt lõi
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                    {program.benefitsTitle}
                  </h2>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {program.benefits.map((group) => (
                    <div key={group.title} className={`surface-card p-6 ${cardRadius}`}>
                      <h3 className="text-highlight text-base font-extrabold">{group.title}</h3>
                      <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="text-accent mt-0.5 h-4 w-4 shrink-0" />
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
                  <span className="pill-highlight inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    <Rocket className="h-3.5 w-3.5" />
                    Thông điệp đào tạo
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                    Định hướng sản phẩm thực tế
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {program.messaging.map((msg, idx) => (
                    <div key={msg} className="surface-card rounded-2xl p-6 shadow-sm">
                      <div className="text-accent font-mono-tech text-xs font-extrabold">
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

      {/* Section 4: Student Feedback (Zalo Screenshots + Lightbox) */}
      <section
        id="feedback"
        className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <span className="pill-highlight inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              Đánh giá thực tế
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {program.feedback.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {program.feedback.subtitle}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {program.feedback.items.map((item) =>
              item.screenshot ? (
                <article
                  key={item.name}
                  className={`surface-card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-[var(--border-strong)] ${cardRadius}`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: item.screenshot!,
                        alt: `Feedback Zalo của ${item.name}`,
                      })
                    }
                    className="relative block w-full cursor-zoom-in overflow-hidden bg-[#e3e8ef] text-left"
                    aria-label={`Phóng to feedback của ${item.name}`}
                  >
                    <img
                      src={item.screenshot}
                      alt={`Feedback của ${item.name} — ${item.cohort}`}
                      loading="lazy"
                      className="w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                      Xem rõ
                    </span>
                  </button>

                  <div className="flex items-center gap-3 border-t border-[var(--border-subtle)] p-4">
                    <div className="pill-accent flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono-tech text-xs font-extrabold">
                      {getInitials(item.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[var(--text-primary)]">
                        {item.name}
                      </div>
                      <div className="truncate text-xs text-[var(--text-muted)]">
                        {item.role} • {item.cohort}
                      </div>
                    </div>
                  </div>
                </article>
              ) : (
                <article
                  key={item.name}
                  className={`surface-card flex flex-col justify-between p-6 transition hover:border-[var(--border-strong)] ${cardRadius}`}
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-amber-400"
                      aria-label={`${item.rating} trên 5 sao`}
                    >
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <div className="pill-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono-tech text-xs font-extrabold">
                      {getInitials(item.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[var(--text-primary)]">
                        {item.name}
                      </div>
                      <div className="truncate text-xs text-[var(--text-muted)]">
                        {item.role} • {item.cohort}
                      </div>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>

          {lightboxImage && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              onClick={() => setLightboxImage(null)}
            >
              <div
                className="relative max-h-[90vh] max-w-xl overflow-hidden rounded-3xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
                  aria-label="Đóng xem ảnh"
                >
                  <X className="h-4 w-4" />
                </button>
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  className="max-h-[88vh] w-auto rounded-3xl object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 5: 3 COMPLETELY DIFFERENT Registration Forms & Layouts per Course */}
      <section
        id="dang-ky"
        className="scroll-mt-28 border-b border-[var(--border-subtle)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* ===== FORM VARIANT 2 (MOBILE APP PRO): Centered Startup Card with Top Outcomes Bar ===== */}
          {isMobile ? (
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <span className="pill-highlight inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
                  <Rocket className="h-3.5 w-3.5" />
                  Nhận lộ trình 40 buổi &amp; Tư vấn 1:1
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Sẵn sàng đưa ứng dụng thật lên Store?
                </h2>
                <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                  {program.contact.consultationNote}
                </p>
              </div>

              {/* Compact Outcomes + Quick Connect Strip */}
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="surface-card rounded-2xl p-4 text-center shadow-sm">
                  <div className="text-[11px] font-bold uppercase text-[var(--text-muted)]">
                    Đầu ra mục tiêu
                  </div>
                  <div className="text-accent mt-1 text-sm font-extrabold">
                    {program.outcomes.roles[0]}
                  </div>
                </div>
                <a
                  href={`tel:${program.contact.hotlineTel}`}
                  className="surface-card flex flex-col items-center justify-center rounded-2xl p-4 text-center shadow-sm transition hover:border-emerald-500"
                >
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-emerald-600">
                    <Phone className="h-3.5 w-3.5" />
                    Gọi nhanh tư vấn
                  </div>
                  <div className="mt-1 font-mono-tech text-sm font-extrabold text-[var(--text-primary)]">
                    {program.contact.hotlineDisplay}
                  </div>
                </a>
                <a
                  href={program.contact.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center rounded-2xl bg-[#0068FF] p-4 text-center text-white shadow-md transition hover:brightness-110"
                >
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase opacity-90">
                    <MessageCircle className="h-3.5 w-3.5" />
                    Kết nối Zalo nhanh
                  </div>
                  <div className="mt-1 font-mono-tech text-sm font-extrabold">
                    {program.contact.zaloDisplay}
                  </div>
                </a>
              </div>

              {/* Centered Startup 2-Column Input Form */}
              <div className="surface-card mt-6 rounded-[2rem] border-2 border-[var(--border-strong)] p-6 shadow-xl sm:p-10">
                {!submittedLead ? (
                  <form onSubmit={handleInlineSubmit} className="space-y-5" noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="mobile-name"
                          className="block text-xs font-bold text-[var(--text-secondary)]"
                        >
                          Họ và tên <span className="text-highlight">*</span>
                        </label>
                        <input
                          id="mobile-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Ví dụ: Nguyễn Văn An"
                          className="mt-1.5 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-accent)] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="mobile-phone"
                          className="block text-xs font-bold text-[var(--text-secondary)]"
                        >
                          Số điện thoại / Zalo <span className="text-highlight">*</span>
                        </label>
                        <input
                          id="mobile-phone"
                          type="tel"
                          inputMode="numeric"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="09xxxxxxxx (10 chữ số)"
                          className="mt-1.5 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-accent)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="mobile-goal"
                        className="block text-xs font-bold text-[var(--text-secondary)]"
                      >
                        Mục tiêu chính khi học Mobile App
                      </label>
                      <select
                        id="mobile-goal"
                        value={mobileGoal}
                        onChange={(e) => setMobileGoal(e.target.value)}
                        className="mt-1.5 w-full cursor-pointer rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--brand-accent)] focus:outline-none"
                      >
                        {MOBILE_GOAL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <div className="block text-xs font-bold text-[var(--text-secondary)]">
                        Nền tảng phát hành bạn quan tâm
                      </div>
                      <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                        {MOBILE_PLATFORM_OPTIONS.map((plat) => (
                          <button
                            key={plat}
                            type="button"
                            onClick={() => setMobilePlatform(plat)}
                            className={`cursor-pointer rounded-2xl px-3.5 py-2.5 text-xs font-bold transition ${
                              mobilePlatform === plat
                                ? 'pill-highlight'
                                : 'surface-elevated text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            {plat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {formError && (
                      <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-500">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn-cta flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl py-4 text-sm font-extrabold"
                    >
                      <span>Nhận lộ trình 40 buổi &amp; tư vấn 1:1 (Online)</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <p className="text-center text-[11px] text-[var(--text-muted)]">
                      Lớp giới hạn 6 học viên • Hình thức Online 100% • Thông tin được bảo mật.
                    </p>
                  </form>
                ) : (
                  renderSuccessCard()
                )}
              </div>
            </div>
          ) : isEmbedded ? (
            /* ===== FORM VARIANT 3 (EMBEDDED & IoT): Reversed Technical Console Form (Left) + Hardware Outcomes (Right) ===== */
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Column: Industrial Technical Form */}
              <div className="surface-card overflow-hidden rounded-xl lg:col-span-7">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3.5">
                  <div className="flex items-center gap-2 font-mono-tech text-xs font-extrabold uppercase text-[var(--text-primary)]">
                    <Terminal className="text-highlight h-4 w-4" />
                    <span>REGISTRATION_SPEC // EMBEDDED_IOT</span>
                  </div>
                  <span className="pill-accent rounded-md px-2 py-0.5 font-mono-tech text-[10px] font-bold">
                    ONLINE • 9 THÁNG
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <h2 className="text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
                    Đăng ký tư vấn khóa Embedded &amp; IoT
                  </h2>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                    {program.contact.consultationNote}
                  </p>

                  {!submittedLead ? (
                    <form onSubmit={handleInlineSubmit} className="mt-6 space-y-4" noValidate>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="emb-name"
                            className="font-mono-tech block text-[11px] font-bold uppercase text-[var(--text-muted)]"
                          >
                            01 // Họ và tên <span className="text-highlight">*</span>
                          </label>
                          <input
                            id="emb-name"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Nguyễn Văn An"
                            className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-highlight)] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="emb-phone"
                            className="font-mono-tech block text-[11px] font-bold uppercase text-[var(--text-muted)]"
                          >
                            02 // Số điện thoại / Zalo <span className="text-highlight">*</span>
                          </label>
                          <input
                            id="emb-phone"
                            type="tel"
                            inputMode="numeric"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="09xxxxxxxx"
                            className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-highlight)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="emb-bg"
                          className="font-mono-tech block text-[11px] font-bold uppercase text-[var(--text-muted)]"
                        >
                          03 // Nền tảng hiện tại
                        </label>
                        <select
                          id="emb-bg"
                          value={embeddedBg}
                          onChange={(e) => setEmbeddedBg(e.target.value)}
                          className="mt-1.5 w-full cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--brand-highlight)] focus:outline-none"
                        >
                          {EMBEDDED_BG_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <div className="font-mono-tech block text-[11px] font-bold uppercase text-[var(--text-muted)]">
                          04 // Hướng đồ án phần cứng quan tâm
                        </div>
                        <div className="mt-2 grid gap-2 sm:grid-cols-3">
                          {EMBEDDED_PROJECT_OPTIONS.map((proj) => (
                            <button
                              key={proj}
                              type="button"
                              onClick={() => setEmbeddedProject(proj)}
                              className={`cursor-pointer rounded-lg px-3 py-2 text-left text-xs font-bold transition ${
                                embeddedProject === proj
                                  ? 'pill-highlight'
                                  : 'surface-elevated text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                              }`}
                            >
                              {proj}
                            </button>
                          ))}
                        </div>
                      </div>

                      {formError && (
                        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-400">
                          {formError}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="btn-cta flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg py-3.5 text-sm font-extrabold"
                      >
                        <span>Gửi yêu cầu tư vấn khóa Embedded &amp; IoT</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  ) : (
                    renderSuccessCard()
                  )}
                </div>
              </div>

              {/* Right Column: Hardware Career Outcomes + Quick Call/Zalo */}
              <div className="space-y-5 lg:col-span-5">
                <div className="surface-card rounded-xl p-6">
                  <div className="font-mono-tech flex items-center gap-2 text-xs font-extrabold uppercase text-[var(--text-primary)]">
                    <Briefcase className="text-accent h-4 w-4" />
                    <span>Vị trí nghề nghiệp đầu ra</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {program.outcomes.roles.map((role) => (
                      <span
                        key={role}
                        className="pill-accent inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        {role}
                      </span>
                    ))}
                  </div>
                  {program.outcomes.jobPlacementCommitment && (
                    <div className="pill-highlight mt-4 rounded-lg p-3.5 text-xs">
                      <div className="flex items-center gap-1.5 font-extrabold">
                        <Handshake className="h-4 w-4" />
                        <span>Cam kết giới thiệu việc làm</span>
                      </div>
                      <p className="mt-1 text-[var(--text-secondary)]">
                        {program.outcomes.jobPlacementCommitment}
                      </p>
                    </div>
                  )}
                </div>

                <div className="surface-card rounded-xl p-6">
                  <div className="font-mono-tech text-xs font-extrabold uppercase text-[var(--text-primary)]">
                    Kết nối nhanh Hotline &amp; Zalo
                  </div>
                  <div className="mt-4 space-y-2.5">
                    <a
                      href={`tel:${program.contact.hotlineTel}`}
                      className="flex items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/15 py-3 text-sm font-extrabold text-emerald-400 transition hover:bg-emerald-500 hover:text-emerald-950"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Gọi nhanh: {program.contact.hotlineDisplay}</span>
                    </a>
                    <a
                      href={program.contact.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg bg-[#0068FF] py-3 text-sm font-extrabold text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Zalo tư vấn: {program.contact.zaloDisplay}</span>
                    </a>
                  </div>
                  {program.enrollment.keyword && (
                    <div className="surface-elevated mt-3 flex items-center justify-between rounded-lg px-3.5 py-2 text-xs">
                      <span className="text-[var(--text-muted)]">Từ khóa nhắn tin:</span>
                      <button
                        type="button"
                        onClick={() => handleCopyKeyword(program.enrollment.keyword!)}
                        className="pill-highlight inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech font-bold"
                      >
                        <span>{program.enrollment.keyword}</span>
                        {copiedKeyword ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* ===== FORM VARIANT 1 (AI ENGINEER 360): Left Outcomes + Right Pill-Selector Assessment Form ===== */
            <>
              <div className="mb-10 max-w-2xl">
                <span className="pill-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  <Briefcase className="h-3.5 w-3.5" />
                  Đánh giá đầu vào &amp; Tư vấn lộ trình
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Đầu ra nghề nghiệp &amp; Đăng ký nhận tư vấn
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {program.contact.consultationNote}
                </p>
              </div>

              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-5">
                  <div className="surface-card rounded-3xl p-6">
                    <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                      <Briefcase className="text-accent h-4 w-4" />
                      <span>Định hướng nghề nghiệp &amp; Đầu ra</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {program.outcomes.roles.map((role) => (
                        <span
                          key={role}
                          className="pill-accent inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          {role}
                        </span>
                      ))}
                    </div>
                    {program.outcomes.outputLevel && (
                      <p className="text-highlight mt-4 text-sm font-bold">
                        {program.outcomes.outputLevel}
                      </p>
                    )}
                    <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-4 text-xs">
                      <div className="surface-elevated rounded-xl p-3">
                        <dt className="text-[var(--text-muted)]">Quy mô lớp</dt>
                        <dd className="mt-1 font-bold text-[var(--text-primary)]">
                          {program.classSize}
                        </dd>
                      </div>
                      <div className="surface-elevated rounded-xl p-3">
                        <dt className="text-[var(--text-muted)]">Hình thức</dt>
                        <dd className="text-accent mt-1 font-bold">
                          {program.learningFormat} • {program.duration}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="surface-card rounded-3xl p-6">
                    <div className="text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                      Kết nối nhanh với AI5
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <a
                        href={`tel:${program.contact.hotlineTel}`}
                        className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-3 text-xs font-extrabold text-emerald-300 transition hover:bg-emerald-500 hover:text-emerald-950"
                      >
                        <Phone className="h-4 w-4" />
                        <span>{program.contact.hotlineDisplay}</span>
                      </a>
                      <a
                        href={program.contact.zaloUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 rounded-2xl bg-[#0068FF] px-4 py-3 text-xs font-extrabold text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Zalo nhanh</span>
                      </a>
                    </div>
                    {program.enrollment.keyword && (
                      <div className="surface-elevated mt-4 flex items-center justify-between rounded-xl px-4 py-2.5 text-xs">
                        <span className="text-[var(--text-muted)]">Từ khóa nhắn tư vấn:</span>
                        <button
                          type="button"
                          onClick={() => handleCopyKeyword(program.enrollment.keyword!)}
                          className="pill-highlight inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono-tech font-bold"
                        >
                          <span>{program.enrollment.keyword}</span>
                          {copiedKeyword ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: AI360 Pill-Assessment Form */}
                <div className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                      Nhận lộ trình AI Engineer 360 &amp; đánh giá đầu vào
                    </h3>
                    <span className="pill-accent inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold">
                      <Laptop className="h-3.5 w-3.5" />
                      {program.learningFormat}
                    </span>
                  </div>

                  {!submittedLead ? (
                    <form onSubmit={handleInlineSubmit} className="mt-6 space-y-4" noValidate>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ai-name"
                            className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]"
                          >
                            Họ và tên <span className="text-highlight">*</span>
                          </label>
                          <input
                            id="ai-name"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Ví dụ: Nguyễn Văn An"
                            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-highlight)] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ai-phone"
                            className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]"
                          >
                            Số điện thoại / Zalo <span className="text-highlight">*</span>
                          </label>
                          <input
                            id="ai-phone"
                            type="tel"
                            inputMode="numeric"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="09xxxxxxxx (10 chữ số)"
                            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-highlight)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          Trình độ hiện tại của bạn
                        </div>
                        <div className="mt-2 grid gap-2 sm:grid-cols-3">
                          {AI_LEVEL_OPTIONS.map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setAiLevel(lvl)}
                              className={`cursor-pointer rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                                aiLevel === lvl
                                  ? 'pill-highlight'
                                  : 'surface-elevated text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          Vị trí mục tiêu sau khóa học
                        </div>
                        <div className="mt-2 grid gap-2 sm:grid-cols-3">
                          {program.outcomes.roles.map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => setAiRole(r)}
                              className={`cursor-pointer rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                                aiRole === r
                                  ? 'pill-accent'
                                  : 'surface-elevated text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                              }`}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="ai-note"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]"
                        >
                          Câu hỏi thêm (tùy chọn)
                        </label>
                        <textarea
                          id="ai-note"
                          rows={2}
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="Ví dụ: Mình muốn hỏi lịch học buổi tối và lộ trình chi tiết 8 giai đoạn..."
                          className="mt-1.5 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-highlight)] focus:outline-none"
                        />
                      </div>

                      {formError && (
                        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-400">
                          {formError}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="btn-cta flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold"
                      >
                        <span>Đăng ký nhận lộ trình AI360</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  ) : (
                    renderSuccessCard()
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Laptop,
  Menu,
  MessageCircle,
  MessageSquareQuote,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { ProgramData } from '../types/program';

interface PageProps {
  program: ProgramData;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenRegisterModal: () => void;
}

const AI_LEVEL_OPTIONS = [
  'Bắt đầu từ số 0',
  'Đã biết lập trình cơ bản',
  'Đang đi làm CNTT / Dữ liệu',
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function AiEngineerPage({
  program,
  isDark,
  onToggleTheme,
  onOpenRegisterModal,
}: PageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeStageIdx, setActiveStageIdx] = useState(5);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [copiedKeyword, setCopiedKeyword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [aiLevel, setAiLevel] = useState(AI_LEVEL_OPTIONS[0]);
  const [aiRole, setAiRole] = useState(program.outcomes.roles[0] ?? 'AI Application Developer');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ fullName: string; phone: string } | null>(null);

  const selectedStage = program.roadmap[activeStageIdx] ?? program.roadmap[0];

  function handleCopyKeyword(keyword: string) {
    navigator.clipboard?.writeText(keyword);
    setCopiedKeyword(true);
    setTimeout(() => setCopiedKeyword(false), 1800);
  }

  function handleSubmit(e: FormEvent) {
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
    setFormError(null);
    setSubmitted({ fullName: trimmedName, phone: normalizedPhone });
  }

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Classic Full-Width Sticky Header with Top Announcement Strip */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/92 backdrop-blur-md">
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
            <div className="flex items-center gap-2 text-[var(--text-secondary)]">
              <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
              <span className="line-clamp-1 font-medium">{program.announcementText}</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`tel:${program.contact.hotlineTel}`}
                className="hidden items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-bold text-[var(--text-primary)] sm:inline-flex"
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

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="pill-accent flex h-10 w-10 items-center justify-center rounded-xl font-mono-tech text-xs font-extrabold">
              AI5
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold text-[var(--text-primary)]">
                AI5 <span className="text-accent">|</span> AI ENGINEER 360
              </div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                12 Tháng • 8 Giai đoạn • Online
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--text-secondary)] lg:flex">
            <a href="#lo-trinh" className="hover:text-[var(--text-primary)]">Lộ trình 8 giai đoạn</a>
            <a href="#loi-ich" className="hover:text-[var(--text-primary)]">Lợi ích chính</a>
            <a href="#dac-quyen" className="hover:text-[var(--text-primary)]">Đặc quyền AI5</a>
            <a href="#feedback" className="hover:text-[var(--text-primary)]">Feedback</a>
            <a href="#dang-ky" className="hover:text-[var(--text-primary)]">Đăng ký tư vấn</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)]"
            >
              {isDark ? <Sun className="text-highlight h-3.5 w-3.5" /> : <Moon className="text-accent h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isDark ? 'Sáng' : 'Tối'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:hidden"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-2 text-sm font-semibold">
              <a href="#lo-trinh" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Lộ trình 8 giai đoạn</a>
              <a href="#loi-ich" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Lợi ích chính</a>
              <a href="#dac-quyen" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Đặc quyền AI5</a>
              <a href="#feedback" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Feedback</a>
              <a href="#dang-ky" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Đăng ký tư vấn</a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* CENTERED MONUMENTAL HERO + FULL-WIDTH 8-STAGE INTERACTIVE PIPELINE */}
        <section id="top" className="hero-glow grid-pattern border-b border-[var(--border-subtle)] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <div className="pill-highlight inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{program.brand} • Hình thức {program.learningFormat}</span>
            </div>

            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
              {program.name}
              <span className="text-highlight mt-3 block text-2xl sm:text-4xl">
                {program.slogan}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {program.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenRegisterModal}
                className="btn-cta inline-flex cursor-pointer items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-extrabold"
              >
                <span>Đăng ký nhận lộ trình AI360</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={`tel:${program.contact.hotlineTel}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3.5 text-sm font-bold text-[var(--text-primary)]"
              >
                <Phone className="text-accent h-4 w-4" />
                <span>Gọi nhanh: {program.contact.hotlineDisplay}</span>
              </a>
            </div>

            {/* Full-Width Interactive 8-Stage Pipeline Bar */}
            <div className="surface-card mt-12 rounded-3xl p-5 text-left shadow-2xl sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                  <GraduationCap className="text-accent h-4 w-4" />
                  <span>Mô phỏng 8 giai đoạn đào tạo (12 tháng)</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1"><Clock className="text-accent h-3.5 w-3.5" /> {program.duration}</span>
                  <span className="inline-flex items-center gap-1"><Users className="text-accent h-3.5 w-3.5" /> {program.classSize}</span>
                  <span className="pill-accent rounded-full px-2.5 py-0.5 font-bold">{program.learningFormat}</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
                {program.roadmap.map((stage, idx) => (
                  <button
                    key={stage.order}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`cursor-pointer rounded-2xl p-3 text-left transition ${
                      idx === activeStageIdx
                        ? 'btn-cta scale-[1.02]'
                        : 'surface-elevated hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="font-mono-tech text-[11px] font-extrabold opacity-80">
                      0{stage.order}
                    </div>
                    <div className="mt-1 text-xs font-bold leading-snug">
                      {stage.title}
                    </div>
                  </button>
                ))}
              </div>

              <div className="surface-elevated mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 text-xs">
                <div>
                  <span className="text-highlight font-mono-tech font-extrabold">
                    ĐANG CHỌN GIAI ĐOẠN 0{selectedStage.order}:
                  </span>{' '}
                  <strong className="text-sm text-[var(--text-primary)]">{selectedStage.title}</strong>
                </div>
                <span className="text-[var(--text-secondary)]">
                  Theo sát tiến độ &amp; đánh giá từng giai đoạn trên <strong className="text-accent">AI5LMS</strong>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: 3 CORE VALUE PILLARS */}
        <section id="loi-ich" className="scroll-mt-24 border-b border-[var(--border-subtle)] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <span className="pill-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="h-3.5 w-3.5" />
                Những lợi ích chính
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">
                Học đến đâu, xây sản phẩm AI đến đó
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {program.benefits.map((group, idx) => (
                <div key={group.title} className="surface-card rounded-3xl p-6">
                  <div className="text-accent font-mono-tech text-xs font-extrabold">0{idx + 1}</div>
                  <h3 className="text-highlight mt-2 text-lg font-extrabold">{group.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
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
          </div>
        </section>

        {/* SECTION: ROADMAP 4x2 MILESTONES */}
        <section id="lo-trinh" className="scroll-mt-24 border-b border-[var(--border-subtle)] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="pill-highlight inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Giáo trình 12 tháng
                </span>
                <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">{program.roadmapTitle}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {program.techStack.slice(0, 5).map((t) => (
                  <span key={t} className="font-mono-tech surface-elevated rounded-lg px-2.5 py-1 text-xs font-semibold">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {program.roadmap.map((stage) => (
                <div key={stage.order} className="surface-card rounded-3xl p-5 transition hover:-translate-y-1 hover:border-[var(--border-strong)]">
                  <div className="flex items-center justify-between">
                    <span className="bar-base flex h-10 w-10 items-center justify-center rounded-2xl font-mono-tech text-sm font-extrabold text-white">
                      0{stage.order}
                    </span>
                    <span className="font-mono-tech text-[11px] font-bold text-[var(--text-muted)]">
                      STAGE {stage.order}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-extrabold text-[var(--text-primary)]">{stage.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: PRIVILEGES (Sticky Manifesto Left + 2-Col Checklist Right) */}
        <section id="dac-quyen" className="scroll-mt-24 border-b border-[var(--border-subtle)] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="surface-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-4">
                <div>
                  <span className="pill-highlight inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase">
                    <Award className="h-3.5 w-3.5" />
                    Đặc quyền AI5
                  </span>
                  <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">{program.privilegesTitle}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Đồng hành cùng chuyên gia trên 8 năm kinh nghiệm từng làm việc với IBM, SK, NVIDIA — lớp tối đa 6 học viên và hỗ trợ 24/7.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenRegisterModal}
                  className="btn-cta mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold"
                >
                  <span>Nhận tư vấn lộ trình 1:1</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
                {program.privileges.map((priv, idx) => (
                  <div key={idx} className="surface-card flex items-start gap-3 rounded-2xl p-4">
                    <Star className="text-highlight mt-0.5 h-4 w-4 shrink-0 fill-current" />
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{priv.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: ZALO FEEDBACKS */}
        <section id="feedback" className="scroll-mt-24 border-b border-[var(--border-subtle)] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <span className="pill-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                <MessageSquareQuote className="h-3.5 w-3.5" />
                Đánh giá học viên
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">{program.feedback.title}</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{program.feedback.subtitle}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {program.feedback.items.map((item) => (
                <article key={item.name} className="surface-card group flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1">
                  {item.screenshot && (
                    <button
                      type="button"
                      onClick={() => setLightboxImage({ src: item.screenshot!, alt: `Feedback của ${item.name}` })}
                      className="relative flex aspect-[9/7.6] w-full cursor-zoom-in items-center justify-center overflow-hidden bg-[var(--bg-elevated)]"
                    >
                      <img src={item.screenshot} alt={item.name} loading="lazy" className="h-full w-full object-cover object-top" />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" /> Xem rõ
                      </span>
                    </button>
                  )}
                  <div className="mt-auto flex items-center gap-3 border-t border-[var(--border-subtle)] p-4">
                    <div className="pill-accent flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono-tech text-xs font-extrabold">
                      {getInitials(item.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold">{item.name}</div>
                      <div className="truncate text-xs text-[var(--text-muted)]">{item.role}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: REGISTRATION (Split Outcomes Left + Assessment Form Right) */}
        <section id="dang-ky" className="scroll-mt-24 border-b border-[var(--border-subtle)] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="surface-card rounded-3xl p-6">
                <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider">
                  <Briefcase className="text-accent h-4 w-4" />
                  <span>Định hướng nghề nghiệp</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {program.outcomes.roles.map((r) => (
                    <span key={r} className="pill-accent inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold">
                      <FolderGit2 className="h-3.5 w-3.5" /> {r}
                    </span>
                  ))}
                </div>
                {program.outcomes.outputLevel && (
                  <p className="text-highlight mt-4 text-sm font-bold">{program.outcomes.outputLevel}</p>
                )}
              </div>

              <div className="surface-card rounded-3xl p-6">
                <div className="text-sm font-extrabold uppercase tracking-wider">Kết nối nhanh với AI5</div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a href={`tel:${program.contact.hotlineTel}`} className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 py-3 text-xs font-extrabold text-emerald-300">
                    <Phone className="h-4 w-4" /> {program.contact.hotlineDisplay}
                  </a>
                  <a href={program.contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-2xl bg-[#0068FF] py-3 text-xs font-extrabold text-white">
                    <MessageCircle className="h-4 w-4" /> Zalo nhanh
                  </a>
                </div>
                {program.enrollment.keyword && (
                  <div className="surface-elevated mt-4 flex items-center justify-between rounded-xl px-4 py-2.5 text-xs">
                    <span className="text-[var(--text-muted)]">Từ khóa tư vấn:</span>
                    <button
                      type="button"
                      onClick={() => handleCopyKeyword(program.enrollment.keyword!)}
                      className="pill-highlight inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono-tech font-bold"
                    >
                      <span>{program.enrollment.keyword}</span>
                      {copiedKeyword ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-extrabold">Nhận lộ trình AI Engineer 360 &amp; tư vấn đầu vào</h2>
                <span className="pill-accent inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold">
                  <Laptop className="h-3.5 w-3.5" /> Online
                </span>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Họ và tên *"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm"
                    />
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Số điện thoại / Zalo (10 số) *"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm"
                    />
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase text-[var(--text-secondary)]">Trình độ hiện tại</div>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      {AI_LEVEL_OPTIONS.map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setAiLevel(lvl)}
                          className={`cursor-pointer rounded-xl px-3 py-2.5 text-xs font-bold ${
                            aiLevel === lvl ? 'pill-highlight' : 'surface-elevated text-[var(--text-secondary)]'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase text-[var(--text-secondary)]">Vị trí mục tiêu</div>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      {program.outcomes.roles.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setAiRole(r)}
                          className={`cursor-pointer rounded-xl px-3 py-2.5 text-xs font-bold ${
                            aiRole === r ? 'pill-accent' : 'surface-elevated text-[var(--text-secondary)]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Câu hỏi thêm về lịch học buổi tối / lộ trình (tùy chọn)"
                    className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm"
                  />

                  {formError && <p className="text-xs font-medium text-red-400">{formError}</p>}

                  <button type="submit" className="btn-cta flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold">
                    <span>Đăng ký nhận lộ trình AI360</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="pill-accent mt-6 rounded-2xl p-5 text-sm">
                  <div className="font-extrabold">Đã ghi nhận thông tin tư vấn!</div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Cảm ơn {submitted.fullName} ({submitted.phone}). Tư vấn viên AI5 sẽ liên hệ gửi lộ trình chi tiết cho bạn.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--bg-page)] pt-10 pb-28 sm:pb-20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-xs sm:px-6">
          <div>
            <div className="text-sm font-extrabold">{program.brand}</div>
            <div className="mt-1 text-[var(--text-muted)]">
              Hotline: {program.contact.hotlineDisplay} • Zalo: {program.contact.zaloDisplay} • Hình thức Online
            </div>
          </div>
          <a href={program.enrollment.websiteUrl} target="_blank" rel="noopener noreferrer" className="pill-highlight inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-bold">
            <span>{program.enrollment.websiteLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      {/* Floating Quick Connect */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
        <div className="flex items-center gap-2">
          <a href={`tel:${program.contact.hotlineTel}`} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg">
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">{program.contact.hotlineDisplay}</span>
            <span className="sm:hidden">Gọi</span>
          </a>
          <a href={program.contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#0068FF] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg">
            <MessageCircle className="h-4 w-4" />
            <span>Zalo nhanh</span>
          </a>
        </div>
        <button type="button" onClick={onOpenRegisterModal} className="btn-cta cursor-pointer rounded-full px-4 py-2.5 text-xs font-extrabold">
          Nhận lộ trình AI360
        </button>
      </div>

      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setLightboxImage(null)}>
          <div className="relative max-w-xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setLightboxImage(null)} className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white">
              <X className="h-4 w-4" />
            </button>
            <img src={lightboxImage.src} alt={lightboxImage.alt} className="max-h-[88vh] rounded-3xl object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}

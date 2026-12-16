import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  ExternalLink,
  MessageCircle,
  Moon,
  Phone,
  Rocket,
  Smartphone,
  Sparkles,
  Sun,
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

const MOBILE_GOAL_OPTIONS = [
  'Xin việc Fresher Mobile App Developer',
  'Tự xây app thật cho dự án / startup',
  'Dev Web chuyển sang React Native',
];

const MOBILE_PLATFORM_OPTIONS = ['iOS (App Store)', 'Android (Google Play)', 'Cả iOS & Android'];

export function MobileAppPage({
  program,
  isDark,
  onToggleTheme,
  onOpenRegisterModal,
}: PageProps) {
  const [openStages, setOpenStages] = useState<number[]>([1, 2]);
  const [phoneStageIdx, setPhoneStageIdx] = useState(5);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [mobileGoal, setMobileGoal] = useState(MOBILE_GOAL_OPTIONS[0]);
  const [mobilePlatform, setMobilePlatform] = useState(MOBILE_PLATFORM_OPTIONS[2]);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ fullName: string; phone: string } | null>(null);

  const activePhoneStage = program.roadmap[phoneStageIdx] ?? program.roadmap[0];
  const [firstFeedback, ...otherFeedbacks] = program.feedback.items;

  function toggleStage(order: number) {
    setOpenStages((prev) =>
      prev.includes(order) ? prev.filter((id) => id !== order) : [...prev, order],
    );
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
      {/* FLOATING PILL NAVBAR (Apple / Startup Launch Style — NO top bar!) */}
      <div className="sticky top-3 z-40 px-4">
        <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 px-4 py-2.5 shadow-lg backdrop-blur-md sm:px-6">
          <a href="#top" className="flex items-center gap-2">
            <span className="btn-cta flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold">
              M5
            </span>
            <span className="text-sm font-extrabold tracking-tight">
              MMO5A <span className="text-accent hidden sm:inline">• Mobile App Pro</span>
            </span>
          </a>

          <nav className="hidden items-center gap-5 text-xs font-bold text-[var(--text-secondary)] md:flex">
            <a href="#lo-trinh" className="hover:text-[var(--text-primary)]">40 Buổi học</a>
            <a href="#dac-quyen" className="hover:text-[var(--text-primary)]">Đặc quyền</a>
            <a href="#feedback" className="hover:text-[var(--text-primary)]">Feedback</a>
            <a href="#dang-ky" className="hover:text-[var(--text-primary)]">Tư vấn 1:1</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${program.contact.hotlineTel}`}
              className="hidden items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 lg:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{program.contact.hotlineDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              aria-label="Đổi giao diện Sáng/Tối"
            >
              {isDark ? <Sun className="text-highlight h-3.5 w-3.5" /> : <Moon className="text-accent h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="btn-cta cursor-pointer rounded-full px-4 py-1.5 text-xs font-extrabold"
            >
              Tư vấn ngay
            </button>
          </div>
        </header>
      </div>

      <main>
        {/* APPLE / APP-STORE LAUNCH HERO WITH FLOATING IPHONE MOCKUP */}
        <section id="top" className="hero-glow dot-pattern py-12 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="pill-accent inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold">
                <Smartphone className="h-3.5 w-3.5" />
                <span>MMO5A Học Viện • React Native &amp; AI Automation • Online</span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Học để xây <span className="text-accent">app thật</span>, phát hành thật lên{' '}
                <span className="text-highlight">Store</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {program.description}
              </p>

              {/* 4 Messaging Chips */}
              <div className="mt-6 flex flex-wrap gap-2">
                {program.messaging.map((m) => (
                  <span key={m} className="surface-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-sm">
                    <Sparkles className="text-highlight h-3.5 w-3.5" /> {m}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a href="#dang-ky" className="btn-cta inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-extrabold">
                  <span>Nhận lộ trình 40 buổi &amp; tư vấn 1:1</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={program.contact.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0068FF] px-6 py-4 text-sm font-extrabold text-white shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat Zalo tư vấn</span>
                </a>
              </div>
            </div>

            {/* Interactive Smartphone Mockup */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[330px]">
                <div className="relative rounded-[2.8rem] border-[7px] border-slate-900 bg-[var(--bg-surface)] p-4 shadow-2xl dark:border-slate-700">
                  <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-slate-900" />
                  <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-pink-500 p-4 text-white">
                    <div className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                      iOS &amp; Android • TypeScript
                    </div>
                    <div className="mt-0.5 text-base font-extrabold">{program.name}</div>
                  </div>
                  <div className="surface-elevated mt-3 rounded-2xl p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <Bot className="text-accent h-4 w-4" /> AI Automation trong App
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      Chatbot, gợi ý nội dung, báo cáo thông minh &amp; checklist phát hành Store.
                    </p>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-1.5">
                    {program.roadmap.map((s, idx) => (
                      <button
                        key={s.order}
                        type="button"
                        onClick={() => setPhoneStageIdx(idx)}
                        className={`cursor-pointer rounded-xl py-1.5 font-mono-tech text-[11px] font-bold ${
                          idx === phoneStageIdx ? 'btn-cta' : 'surface-elevated text-[var(--text-secondary)]'
                        }`}
                      >
                        GĐ {s.order}
                      </button>
                    ))}
                  </div>
                  <div className="surface-elevated mt-2.5 rounded-2xl p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold">Giai đoạn {activePhoneStage.order}</span>
                      {activePhoneStage.duration && (
                        <span className="pill-highlight rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-bold">
                          {activePhoneStage.duration}
                        </span>
                      )}
                    </div>
                    <div className="text-accent mt-1 font-bold">{activePhoneStage.title}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BIG MINIMALIST 4-STAT STRIP */}
        <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 text-center sm:grid-cols-4 sm:px-6">
            <div>
              <div className="text-accent text-2xl font-extrabold sm:text-3xl">{program.duration}</div>
              <div className="mt-1 text-xs font-semibold text-[var(--text-muted)]">Thời gian đào tạo</div>
            </div>
            <div>
              <div className="text-highlight text-2xl font-extrabold sm:text-3xl">40 buổi</div>
              <div className="mt-1 text-xs font-semibold text-[var(--text-muted)]">Học chính + Đồ án riêng</div>
            </div>
            <div>
              <div className="text-accent text-2xl font-extrabold sm:text-3xl">6 học viên</div>
              <div className="mt-1 text-xs font-semibold text-[var(--text-muted)]">Giới hạn sĩ số kèm 1:1</div>
            </div>
            <div>
              <div className="text-highlight text-2xl font-extrabold sm:text-3xl">100% Online</div>
              <div className="mt-1 text-xs font-semibold text-[var(--text-muted)]">Quay lại học không giới hạn</div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE ACCORDION CURRICULUM (8 STAGES) */}
        <section id="lo-trinh" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="pill-accent rounded-full px-3 py-1 text-xs font-bold uppercase">
                  Giáo trình thực chiến
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {program.roadmapTitle} — 40 buổi chính
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  setOpenStages(
                    openStages.length === program.roadmap.length
                      ? [1, 2]
                      : program.roadmap.map((s) => s.order),
                  )
                }
                className="cursor-pointer text-xs font-bold text-[var(--brand-accent)] underline"
              >
                {openStages.length === program.roadmap.length ? 'Thu gọn bớt' : 'Mở xem tất cả 8 giai đoạn'}
              </button>
            </div>

            <div className="mt-8 space-y-3">
              {program.roadmap.map((stage) => {
                const isOpen = openStages.includes(stage.order);
                return (
                  <div key={stage.order} className="surface-card overflow-hidden rounded-2xl shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleStage(stage.order)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="btn-cta flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono-tech text-xs font-extrabold">
                          0{stage.order}
                        </span>
                        <span className="text-sm font-extrabold sm:text-base">{stage.title}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        {stage.duration && (
                          <span className="pill-highlight rounded-full px-3 py-0.5 font-mono-tech text-xs font-bold">
                            {stage.duration}
                          </span>
                        )}
                        <ChevronDown className={`h-4 w-4 transition ${isOpen ? 'rotate-180' : ''}`} />
                      </div>
                    </button>
                    {isOpen && stage.description && (
                      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {stage.description}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {program.capstone && (
              <div className="mt-6 rounded-[2rem] bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 p-6 text-white shadow-xl sm:p-8">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase">
                  <Rocket className="h-3.5 w-3.5" /> Đồ án cuối khóa
                </div>
                <h3 className="mt-3 text-xl font-extrabold">{program.capstone.note}</h3>
                <p className="mt-1.5 text-sm opacity-95">{program.capstone.description}</p>
              </div>
            )}
          </div>
        </section>

        {/* 2x4 MINIMALIST PRIVILEGES BENTO */}
        <section id="dac-quyen" className="scroll-mt-24 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <span className="pill-highlight rounded-full px-3.5 py-1 text-xs font-bold uppercase">
                Quyền lợi học viên MMO5A
              </span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">8 Đặc quyền khác biệt</h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {program.privileges.map((priv, idx) => (
                <div key={idx} className="surface-elevated rounded-[1.75rem] p-5 transition hover:-translate-y-1">
                  <div className="text-highlight font-mono-tech text-xs font-extrabold">0{idx + 1}</div>
                  <h3 className="mt-2 text-sm font-extrabold">{priv.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                    {priv.details.map((d) => (
                      <li key={d} className="flex items-start gap-1.5">
                        <Check className="text-accent mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ASYMMETRIC FEEDBACK SHOWCASE (1 Featured + 2 Side Cards) */}
        <section id="feedback" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 text-center">
              <span className="pill-accent rounded-full px-3.5 py-1 text-xs font-bold uppercase">
                Chia sẻ thật từ học viên
              </span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{program.feedback.title}</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {firstFeedback && (
                <article className="surface-card group overflow-hidden rounded-[2rem] shadow-md lg:col-span-6">
                  {firstFeedback.screenshot && (
                    <button
                      type="button"
                      onClick={() => setLightboxImage({ src: firstFeedback.screenshot!, alt: firstFeedback.name })}
                      className="relative block w-full cursor-zoom-in bg-[#e3e8ef]"
                    >
                      <img src={firstFeedback.screenshot} alt={firstFeedback.name} loading="lazy" className="w-full object-cover" />
                      <span className="absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full bg-black/65 px-3 py-1 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" /> Phóng to
                      </span>
                    </button>
                  )}
                  <div className="p-5">
                    <div className="text-base font-extrabold">{firstFeedback.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{firstFeedback.role}</div>
                  </div>
                </article>
              )}

              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
                {otherFeedbacks.map((item) => (
                  <article key={item.name} className="surface-card group grid overflow-hidden rounded-[2rem] shadow-md sm:grid-cols-12">
                    {item.screenshot && (
                      <button
                        type="button"
                        onClick={() => setLightboxImage({ src: item.screenshot!, alt: item.name })}
                        className="relative block cursor-zoom-in bg-[#e3e8ef] sm:col-span-6"
                      >
                        <img src={item.screenshot} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
                      </button>
                    )}
                    <div className="flex flex-col justify-center p-5 sm:col-span-6">
                      <span className="pill-highlight w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold">
                        Zalo Feedback
                      </span>
                      <div className="mt-2 text-base font-extrabold">{item.name}</div>
                      <div className="text-xs text-[var(--text-muted)]">{item.role}</div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">“{item.quote}”</p>
                      {item.screenshot && (
                        <button
                          type="button"
                          onClick={() => setLightboxImage({ src: item.screenshot!, alt: item.name })}
                          className="text-accent mt-3 w-fit cursor-pointer text-xs font-bold underline"
                        >
                          Xem ảnh tin nhắn gốc →
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CENTERED STARTUP GRADIENT BAND + SINGLE-COLUMN FORM */}
        <section id="dang-ky" className="scroll-mt-24 bg-gradient-to-b from-indigo-500/10 via-pink-500/5 to-transparent py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="surface-card rounded-[2.25rem] p-6 shadow-2xl sm:p-10">
              <div className="text-center">
                <span className="pill-highlight rounded-full px-3.5 py-1 text-xs font-bold uppercase">
                  Đầu ra: {program.outcomes.outputLevel}
                </span>
                <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  Để lại thông tin nhận tư vấn 1:1
                </h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{program.contact.consultationNote}</p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Họ và tên *"
                      className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3.5 text-sm"
                    />
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Số điện thoại / Zalo *"
                      className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3.5 text-sm"
                    />
                  </div>

                  <select
                    value={mobileGoal}
                    onChange={(e) => setMobileGoal(e.target.value)}
                    className="w-full cursor-pointer rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3.5 text-sm font-semibold"
                  >
                    {MOBILE_GOAL_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>

                  <div className="grid gap-2 sm:grid-cols-3">
                    {MOBILE_PLATFORM_OPTIONS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setMobilePlatform(p)}
                        className={`cursor-pointer rounded-2xl py-2.5 text-xs font-bold ${
                          mobilePlatform === p ? 'pill-highlight' : 'surface-elevated text-[var(--text-secondary)]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  {formError && <p className="text-xs font-medium text-red-500">{formError}</p>}

                  <button type="submit" className="btn-cta flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl py-4 text-sm font-extrabold">
                    <span>Nhận lộ trình 40 buổi &amp; tư vấn 1:1 (Online)</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <div className="grid gap-3 pt-2 sm:grid-cols-2">
                    <a href={`tel:${program.contact.hotlineTel}`} className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 py-3 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      <Phone className="h-4 w-4" /> Gọi nhanh: {program.contact.hotlineDisplay}
                    </a>
                    <a href={program.contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-2xl bg-[#0068FF] py-3 text-xs font-extrabold text-white">
                      <MessageCircle className="h-4 w-4" /> Zalo: {program.contact.zaloDisplay}
                    </a>
                  </div>
                </form>
              ) : (
                <div className="pill-accent mt-6 rounded-2xl p-5 text-center text-sm">
                  <div className="font-extrabold">Đã nhận thông tin tư vấn!</div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Đội ngũ MMO5A sẽ liên hệ {submitted.fullName} ({submitted.phone}) ngay.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10 pb-28 sm:pb-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs sm:px-6">
          <div>
            <div className="text-sm font-extrabold">{program.brand}</div>
            <div className="mt-1 text-[var(--text-muted)]">
              Hotline: {program.contact.hotlineDisplay} • Zalo: {program.contact.zaloDisplay} • Online
            </div>
          </div>
          <a href={program.enrollment.websiteUrl} target="_blank" rel="noopener noreferrer" className="pill-accent inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-bold">
            <span>{program.enrollment.websiteLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      {/* Floating Quick Connect */}
      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2">
        <a href={`tel:${program.contact.hotlineTel}`} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg">
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">{program.contact.hotlineDisplay}</span>
        </a>
        <a href={program.contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#0068FF] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg">
          <MessageCircle className="h-4 w-4" />
          <span>Zalo</span>
        </a>
        <button type="button" onClick={onOpenRegisterModal} className="btn-cta cursor-pointer rounded-full px-4 py-2.5 text-xs font-extrabold">
          Tư vấn 1:1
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

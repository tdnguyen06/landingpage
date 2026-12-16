import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  ExternalLink,
  Handshake,
  MessageCircle,
  Moon,
  Phone,
  Radio,
  Sun,
  Terminal,
  Wifi,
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

export function EmbeddedIotPage({
  program,
  isDark,
  onToggleTheme,
  onOpenRegisterModal,
}: PageProps) {
  const [selectedModIdx, setSelectedModIdx] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [copiedKeyword, setCopiedKeyword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [embeddedBg, setEmbeddedBg] = useState(EMBEDDED_BG_OPTIONS[0]);
  const [embeddedProject, setEmbeddedProject] = useState(EMBEDDED_PROJECT_OPTIONS[0]);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ fullName: string; phone: string } | null>(null);

  const activeMod = program.roadmap[selectedModIdx] ?? program.roadmap[0];
  const phase1 = program.roadmap.filter((s) => s.phase?.includes('1'));
  const phase2 = program.roadmap.filter((s) => s.phase?.includes('2'));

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
      {/* INDUSTRIAL HARDWARE DATASHEET HEADER */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border-strong)] bg-[var(--bg-page)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <div className="bar-top flex h-9 w-9 items-center justify-center rounded-md text-white">
              <Cpu className="h-5 w-5" />
            </div>
            <div className="font-mono-tech leading-tight">
              <div className="text-xs font-extrabold tracking-wider">
                AI5 // <span className="text-highlight">EMBEDDED_IOT</span>
              </div>
              <div className="text-[10px] text-[var(--text-muted)]">
                ● ONLINE • STM32 + ESP32 • 9 THÁNG
              </div>
            </div>
          </a>

          <nav className="font-mono-tech hidden items-center gap-5 text-xs font-bold text-[var(--text-secondary)] lg:flex">
            <a href="#lo-trinh" className="hover:text-[var(--brand-highlight)]">[01] LỘ TRÌNH</a>
            <a href="#dac-biet" className="hover:text-[var(--brand-highlight)]">[02] ĐẶC ĐIỂM</a>
            <a href="#dac-quyen" className="hover:text-[var(--brand-highlight)]">[03] ĐẶC QUYỀN</a>
            <a href="#feedback" className="hover:text-[var(--brand-highlight)]">[04] FEEDBACK</a>
            <a href="#dang-ky" className="hover:text-[var(--brand-highlight)]">[05] ĐĂNG KÝ</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${program.contact.hotlineTel}`}
              className="font-mono-tech hidden items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-bold sm:inline-flex"
            >
              <Phone className="text-accent h-3.5 w-3.5" />
              <span>{program.contact.hotlineDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              aria-label="Đổi giao diện"
            >
              {isDark ? <Sun className="text-highlight h-3.5 w-3.5" /> : <Moon className="text-accent h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="btn-cta cursor-pointer rounded-md px-3.5 py-2 font-mono-tech text-xs font-extrabold uppercase"
            >
              Tư vấn →
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* REVERSED TECHNICAL BLUEPRINT HERO (Terminal LEFT, Spec Datasheet RIGHT) */}
        <section id="top" className="hero-glow grid-pattern border-b border-[var(--border-subtle)] py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
            {/* LEFT: Live Hardware Firmware Console */}
            <div className="surface-card overflow-hidden rounded-lg shadow-2xl lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5">
                <div className="font-mono-tech flex items-center gap-2 text-xs font-bold">
                  <Terminal className="text-highlight h-4 w-4" />
                  <span>ai5-hw-lab :: STM32 + ESP32</span>
                </div>
                <span className="font-mono-tech inline-flex items-center gap-1 text-[10px] font-bold text-cyan-400">
                  <Wifi className="h-3 w-3" /> ONLINE
                </span>
              </div>

              <div className="p-4">
                <div className="font-mono-tech space-y-1 rounded-md border border-[var(--border-subtle)] bg-black/55 p-3 text-[11px] text-zinc-200">
                  <div><span className="text-emerald-400">[OK]</span> C &amp; STM32 Peripheral Driver loaded</div>
                  <div><span className="text-cyan-400">[RTOS]</span> FreeRTOS Task Scheduler running</div>
                  <div><span className="text-orange-400">[AI-DRIVER]</span> Hardware verification ready</div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {program.roadmap.map((mod, idx) => (
                    <button
                      key={mod.order}
                      type="button"
                      onClick={() => setSelectedModIdx(idx)}
                      className={`cursor-pointer rounded-md border px-2.5 py-2 text-left font-mono-tech text-[11px] font-bold ${
                        idx === selectedModIdx ? 'pill-highlight' : 'surface-elevated text-[var(--text-secondary)]'
                      }`}
                    >
                      <div className="text-[10px] opacity-75">MOD 0{mod.order}</div>
                      <div className="truncate">{mod.title}</div>
                    </button>
                  ))}
                </div>

                <div className="surface-elevated mt-3 rounded-md p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-accent font-mono-tech font-bold">{activeMod.phase}</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[var(--text-muted)]">
                      <Radio className="text-highlight h-3 w-3" /> Kit thật
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-extrabold">{activeMod.order}. {activeMod.title}</div>
                  {activeMod.description && (
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{activeMod.description}</p>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT: Technical Datasheet Title + Spec Table */}
            <div className="lg:col-span-7">
              <div className="pill-highlight font-mono-tech inline-flex items-center gap-2 rounded-md px-3 py-1 text-xs font-extrabold uppercase">
                <span>DATASHEET // {program.subtitle}</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {program.name}
                <span className="text-highlight mt-2 block text-xl font-bold sm:text-3xl">
                  {program.slogan}
                </span>
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {program.description}
              </p>

              {/* IC Datasheet Spec Grid */}
              <div className="surface-card mt-6 grid grid-cols-2 divide-x divide-y divide-[var(--border-subtle)] rounded-lg font-mono-tech text-xs sm:grid-cols-4 sm:divide-y-0">
                <div className="p-3.5">
                  <div className="text-[10px] text-[var(--text-muted)]">THỜI LƯỢNG</div>
                  <div className="text-highlight mt-1 font-extrabold">{program.duration}</div>
                </div>
                <div className="p-3.5">
                  <div className="text-[10px] text-[var(--text-muted)]">SĨ SỐ TỐI ĐA</div>
                  <div className="mt-1 font-extrabold">10 học viên</div>
                </div>
                <div className="p-3.5">
                  <div className="text-[10px] text-[var(--text-muted)]">PHẦN CỨNG</div>
                  <div className="text-accent mt-1 font-extrabold">STM32 + ESP32</div>
                </div>
                <div className="p-3.5">
                  <div className="text-[10px] text-[var(--text-muted)]">HÌNH THỨC</div>
                  <div className="text-accent mt-1 font-extrabold">100% Online</div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#dang-ky" className="btn-cta inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-sm font-extrabold">
                  <span>Đăng ký tư vấn lộ trình</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href={program.contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#0068FF] px-5 py-3.5 text-sm font-extrabold text-white">
                  <MessageCircle className="h-4 w-4" />
                  <span>Zalo: {program.contact.zaloDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* [01] 2-PHASE SIDE-BY-SIDE ARCHITECTURE */}
        <section id="lo-trinh" className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="font-mono-tech text-highlight text-xs font-extrabold">[01] ARCHITECTURE // LỘ TRÌNH 2 GIAI ĐOẠN</div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">Từ lập trình C đến thiết bị IoT hoàn chỉnh</h2>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {[
                { label: 'PHASE_01 // GIAI ĐOẠN 1: NỀN TẢNG', items: phase1 },
                { label: 'PHASE_02 // GIAI ĐOẠN 2: CHUYÊN MÔN', items: phase2 },
              ].map((col) => (
                <div key={col.label} className="surface-card rounded-lg p-6">
                  <div className="font-mono-tech text-highlight border-b border-[var(--border-subtle)] pb-3 text-xs font-extrabold">
                    {col.label}
                  </div>
                  <div className="mt-4 space-y-3">
                    {col.items.map((stage) => (
                      <div key={stage.order} className="surface-elevated flex items-start gap-3.5 rounded-md border-l-4 border-l-orange-500 p-4">
                        <span className="font-mono-tech text-highlight text-sm font-extrabold">0{stage.order}</span>
                        <div>
                          <h3 className="text-sm font-extrabold sm:text-base">{stage.title}</h3>
                          {stage.description && (
                            <p className="mt-1 text-xs text-[var(--text-secondary)]">{stage.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* [02] 6 TECHNICAL HIGHLIGHTS */}
        <section id="dac-biet" className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="font-mono-tech text-accent text-xs font-extrabold">[02] HARDWARE_SPECS // ĐIỂM ĐẶC BIỆT KHÓA HỌC</div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">Học trên kit, kiểm chứng trên phần cứng thật</h2>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {program.benefits.map((b, idx) => (
                <div key={b.title} className="surface-card rounded-lg border-t-2 border-t-orange-500 p-5">
                  <div className="font-mono-tech text-[11px] font-bold text-[var(--text-muted)]">FEATURE_0{idx + 1}</div>
                  <h3 className="text-highlight mt-1 text-base font-extrabold">{b.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                    {b.items.map((item) => (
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

        {/* [03] PRIVILEGES + JOB PLACEMENT COMMITMENT BANNER */}
        <section id="dac-quyen" className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="font-mono-tech text-highlight text-xs font-extrabold">[03] STUDENT_PRIVILEGES // ĐẶC QUYỀN AI5</div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">{program.privilegesTitle}</h2>

            <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {program.privileges.map((priv, idx) => (
                <div key={idx} className="surface-card rounded-lg p-4">
                  <div className="font-mono-tech text-accent text-[10px] font-extrabold">SPEC_0{idx + 1}</div>
                  <p className="mt-2 text-sm font-bold leading-snug">{priv.title}</p>
                </div>
              ))}
            </div>

            {program.outcomes.jobPlacementCommitment && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border-2 border-orange-500/60 bg-orange-500/10 p-6">
                <div className="flex items-start gap-3">
                  <Handshake className="text-highlight mt-0.5 h-6 w-6 shrink-0" />
                  <div>
                    <div className="font-mono-tech text-highlight text-xs font-extrabold uppercase">
                      CAM KẾT GIỚI THIỆU VIỆC LÀM
                    </div>
                    <p className="mt-1 text-sm font-bold">{program.outcomes.jobPlacementCommitment}</p>
                  </div>
                </div>
                <a href="#dang-ky" className="btn-cta rounded-md px-5 py-2.5 text-xs font-extrabold">
                  Đăng ký tư vấn →
                </a>
              </div>
            )}
          </div>
        </section>

        {/* [04] FEEDBACK LOGS */}
        <section id="feedback" className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="font-mono-tech text-accent text-xs font-extrabold">[04] VERIFIED_LOGS // FEEDBACK HỌC VIÊN</div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">{program.feedback.title}</h2>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {program.feedback.items.map((item, idx) => (
                <article key={item.name} className="surface-card group flex flex-col overflow-hidden rounded-lg">
                  <div className="font-mono-tech flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-[11px] font-bold">
                    <span className="text-highlight">LOG_0{idx + 1}</span>
                    <span className="text-[var(--text-muted)]">{item.name}</span>
                  </div>
                  {item.screenshot && (
                    <button
                      type="button"
                      onClick={() => setLightboxImage({ src: item.screenshot!, alt: item.name })}
                      className="relative flex aspect-[9/7.6] w-full cursor-zoom-in items-center justify-center overflow-hidden bg-[var(--bg-elevated)]"
                    >
                      <img src={item.screenshot} alt={item.name} loading="lazy" className="h-full w-full object-cover object-top" />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white opacity-0 transition group-hover:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" /> Zoom
                      </span>
                    </button>
                  )}
                  <div className="mt-auto border-t border-[var(--border-subtle)] p-3.5 text-xs text-[var(--text-muted)]">{item.role}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* [05] REGISTRATION SPEC FORM (LEFT) + CAREER TRACKS & HOTLINE (RIGHT) */}
        <section id="dang-ky" className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
            <div className="surface-card overflow-hidden rounded-lg lg:col-span-7">
              <div className="font-mono-tech flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-xs font-extrabold">
                <span>[05] REGISTRATION_SPEC // EMBEDDED_IOT</span>
                <span className="text-accent">ONLINE • 9 THÁNG</span>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-extrabold sm:text-2xl">Gửi thông tin tư vấn khóa Embedded &amp; IoT</h2>
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="font-mono-tech text-[11px] font-bold text-[var(--text-muted)]">01 // HỌ VÀ TÊN *</label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Nguyễn Văn An"
                          className="mt-1 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="font-mono-tech text-[11px] font-bold text-[var(--text-muted)]">02 // SĐT / ZALO *</label>
                        <input
                          type="tel"
                          inputMode="numeric"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="09xxxxxxxx"
                          className="mt-1 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-mono-tech text-[11px] font-bold text-[var(--text-muted)]">03 // NỀN TẢNG HIỆN TẠI</label>
                      <select
                        value={embeddedBg}
                        onChange={(e) => setEmbeddedBg(e.target.value)}
                        className="mt-1 w-full cursor-pointer rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-semibold"
                      >
                        {EMBEDDED_BG_OPTIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <div className="font-mono-tech text-[11px] font-bold text-[var(--text-muted)]">04 // ĐỒ ÁN QUAN TÂM</div>
                      <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
                        {EMBEDDED_PROJECT_OPTIONS.map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setEmbeddedProject(p)}
                            className={`cursor-pointer rounded-md px-3 py-2 text-left text-xs font-bold ${
                              embeddedProject === p ? 'pill-highlight' : 'surface-elevated text-[var(--text-secondary)]'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>

                    {formError && <p className="text-xs font-medium text-red-400">{formError}</p>}

                    <button type="submit" className="btn-cta flex w-full cursor-pointer items-center justify-center gap-2 rounded-md py-3.5 text-sm font-extrabold">
                      <span>Gửi yêu cầu tư vấn khóa Embedded &amp; IoT</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                ) : (
                  <div className="pill-accent mt-5 rounded-md p-4 text-sm">
                    <div className="font-extrabold">Đã ghi nhận thông tin!</div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      Tư vấn viên AI5 sẽ liên hệ {submitted.fullName} ({submitted.phone}) trong thời gian sớm nhất.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="surface-card rounded-lg p-6">
                <div className="font-mono-tech flex items-center gap-2 text-xs font-extrabold uppercase">
                  <Briefcase className="text-accent h-4 w-4" /> Vị trí nghề nghiệp
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {program.outcomes.roles.map((r) => (
                    <span key={r} className="pill-accent rounded-md px-3 py-1.5 text-xs font-bold">{r}</span>
                  ))}
                </div>
              </div>

              <div className="surface-card rounded-lg p-6">
                <div className="font-mono-tech text-xs font-extrabold uppercase">Kết nối nhanh Hotline &amp; Zalo</div>
                <div className="mt-4 space-y-2.5">
                  <a href={`tel:${program.contact.hotlineTel}`} className="flex items-center justify-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/15 py-3 text-sm font-extrabold text-emerald-400">
                    <Phone className="h-4 w-4" /> Gọi nhanh: {program.contact.hotlineDisplay}
                  </a>
                  <a href={program.contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-md bg-[#0068FF] py-3 text-sm font-extrabold text-white">
                    <MessageCircle className="h-4 w-4" /> Zalo tư vấn: {program.contact.zaloDisplay}
                  </a>
                </div>
                {program.enrollment.keyword && (
                  <div className="surface-elevated mt-3 flex items-center justify-between rounded-md px-3.5 py-2 text-xs">
                    <span className="text-[var(--text-muted)]">Từ khóa nhắn tin:</span>
                    <button type="button" onClick={() => handleCopyKeyword(program.enrollment.keyword!)} className="pill-highlight inline-flex cursor-pointer items-center gap-1 rounded px-2.5 py-1 font-mono-tech font-bold">
                      <span>{program.enrollment.keyword}</span>
                      {copiedKeyword ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--bg-page)] pt-10 pb-24">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 font-mono-tech text-xs sm:px-6">
          <div>
            <div className="font-extrabold">{program.brand}</div>
            <div className="mt-1 text-[var(--text-muted)]">HOTLINE: {program.contact.hotlineDisplay} • ZALO: {program.contact.zaloDisplay}</div>
          </div>
          <a href={program.enrollment.websiteUrl} target="_blank" rel="noopener noreferrer" className="pill-highlight inline-flex items-center gap-1 rounded-md px-3 py-1.5 font-bold">
            <span>{program.enrollment.websiteLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      {/* Floating Quick Connect */}
      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2">
        <a href={`tel:${program.contact.hotlineTel}`} className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg">
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">{program.contact.hotlineDisplay}</span>
        </a>
        <a href={program.contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md bg-[#0068FF] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-lg">
          <MessageCircle className="h-4 w-4" />
          <span>Zalo</span>
        </a>
        <button type="button" onClick={onOpenRegisterModal} className="btn-cta cursor-pointer rounded-md px-4 py-2.5 font-mono-tech text-xs font-extrabold uppercase">
          Đăng ký
        </button>
      </div>

      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setLightboxImage(null)}>
          <div className="relative max-w-xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setLightboxImage(null)} className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-md bg-black/70 text-white">
              <X className="h-4 w-4" />
            </button>
            <img src={lightboxImage.src} alt={lightboxImage.alt} className="max-h-[88vh] rounded-lg object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}

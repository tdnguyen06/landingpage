import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Laptop,
  MessageCircle,
  Phone,
  Rocket,
  Sparkles,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { ProgramData } from '../types/program';

interface RegisterModalProps {
  program: ProgramData;
  onClose: () => void;
}

interface SubmittedLead {
  fullName: string;
  phone: string;
  extra: string;
}

const MODAL_EXTRA_CONFIG = {
  emerald: {
    heading: 'Nhận lộ trình AI Engineer 360',
    fieldLabel: 'Trình độ hiện tại của bạn',
    options: ['Bắt đầu từ số 0', 'Đã biết Python / lập trình cơ bản', 'Đang đi làm CNTT / Dữ liệu'],
    ctaText: 'Nhận lộ trình & tư vấn AI360',
  },
  indigo: {
    heading: 'Tư vấn 1:1 khóa Mobile App Pro',
    fieldLabel: 'Mục tiêu xây App của bạn',
    options: [
      'Xin việc Fresher Mobile App Developer',
      'Tự làm app thật đưa lên Store',
      'Dev Web mở rộng sang React Native',
    ],
    ctaText: 'Đăng ký tư vấn lộ trình 40 buổi',
  },
  teal: {
    heading: 'Đăng ký tư vấn Embedded & IoT',
    fieldLabel: 'Hướng đồ án phần cứng quan tâm',
    options: [
      'Hệ thống giám sát môi trường',
      'Điều khiển thiết bị từ xa',
      'Gateway thu thập dữ liệu IoT',
    ],
    ctaText: 'Gửi yêu cầu tư vấn Embedded',
  },
};

export function RegisterModal({ program, onClose }: RegisterModalProps) {
  const cfg = MODAL_EXTRA_CONFIG[program.themeVariant];
  const isEmbedded = program.themeVariant === 'teal';
  const isMobile = program.themeVariant === 'indigo';

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [extraOption, setExtraOption] = useState(cfg.options[0]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedLead | null>(null);
  const [copiedKeyword, setCopiedKeyword] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const normalizedPhone = phone.replace(/[\s.-]/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Vui lòng nhập họ và tên đầy đủ.');
      return;
    }
    if (!/^0\d{9}$/.test(normalizedPhone)) {
      setErrorMsg('Vui lòng nhập số điện thoại / Zalo hợp lệ (10 chữ số, bắt đầu bằng số 0).');
      return;
    }

    setErrorMsg(null);
    setSubmitted({
      fullName: trimmedName,
      phone: normalizedPhone,
      extra: extraOption,
    });
  }

  function handleCopyKeyword(keyword: string) {
    navigator.clipboard?.writeText(keyword);
    setCopiedKeyword(true);
    setTimeout(() => setCopiedKeyword(false), 1800);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[92vh] w-full max-w-lg overflow-y-auto border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-7 ${
          isEmbedded ? 'rounded-xl' : isMobile ? 'rounded-[2rem]' : 'rounded-3xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill-highlight inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
              <Users className="h-3.5 w-3.5" />
              <span>{program.classSize}</span>
            </span>
            <span className="pill-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
              <Laptop className="h-3.5 w-3.5" />
              <span>{program.learningFormat}</span>
            </span>
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)]">
              <Clock className="text-accent h-3 w-3" />
              <span>{program.duration}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
            aria-label="Đóng cửa sổ đăng ký"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 border-b border-[var(--border-subtle)] pb-4">
          <h3
            id="register-modal-title"
            className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
          >
            {cfg.heading}
          </h3>
          <p className="text-accent mt-1.5 flex items-center gap-1.5 text-xs font-semibold sm:text-sm">
            {isEmbedded ? (
              <Terminal className="text-highlight h-4 w-4 shrink-0" />
            ) : isMobile ? (
              <Rocket className="text-highlight h-4 w-4 shrink-0" />
            ) : (
              <Sparkles className="text-highlight h-4 w-4 shrink-0" />
            )}
            <span>
              {program.name} • Hình thức {program.learningFormat}
            </span>
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="lead-full-name"
                className={`block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] ${
                  isEmbedded ? 'font-mono-tech' : ''
                }`}
              >
                Họ và tên <span className="text-highlight">*</span>
              </label>
              <input
                id="lead-full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ví dụ: Nguyễn Văn An"
                className={`mt-1.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-highlight)] focus:outline-none ${
                  isEmbedded ? 'rounded-lg' : 'rounded-xl'
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="lead-phone"
                className={`block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] ${
                  isEmbedded ? 'font-mono-tech' : ''
                }`}
              >
                Số điện thoại / Zalo <span className="text-highlight">*</span>
              </label>
              <input
                id="lead-phone"
                type="tel"
                inputMode="numeric"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xxxxxxxx (10 chữ số)"
                className={`mt-1.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-highlight)] focus:outline-none ${
                  isEmbedded ? 'rounded-lg' : 'rounded-xl'
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="lead-extra"
                className={`block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] ${
                  isEmbedded ? 'font-mono-tech' : ''
                }`}
              >
                {cfg.fieldLabel}
              </label>
              <select
                id="lead-extra"
                value={extraOption}
                onChange={(e) => setExtraOption(e.target.value)}
                className={`mt-1.5 w-full cursor-pointer border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--brand-highlight)] focus:outline-none ${
                  isEmbedded ? 'rounded-lg' : 'rounded-xl'
                }`}
              >
                {cfg.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-400">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className={`btn-cta flex w-full cursor-pointer items-center justify-center gap-2 py-3.5 text-sm font-extrabold ${
                isEmbedded ? 'rounded-lg' : 'rounded-xl'
              }`}
            >
              <span>{cfg.ctaText}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={`tel:${program.contact.hotlineTel}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2.5 text-xs font-bold text-[var(--text-primary)]"
              >
                <Phone className="text-accent h-3.5 w-3.5" />
                <span>Gọi {program.contact.hotlineDisplay}</span>
              </a>
              <a
                href={program.contact.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#0068FF] py-2.5 text-xs font-bold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Kết nối Zalo</span>
              </a>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="pill-accent rounded-2xl p-4">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <CheckCircle2 className="h-5 w-5" />
                <span>Đã ghi nhận thông tin liên hệ</span>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">Học viên:</dt>
                  <dd className="font-bold text-[var(--text-primary)]">{submitted.fullName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">SĐT / Zalo:</dt>
                  <dd className="font-mono-tech font-bold text-[var(--text-primary)]">
                    {submitted.phone}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">Nhu cầu:</dt>
                  <dd className="text-highlight text-right font-bold">{submitted.extra}</dd>
                </div>
              </dl>
            </div>

            {program.enrollment.keyword && (
              <div className="surface-elevated flex flex-wrap items-center justify-between gap-2 rounded-2xl p-4 text-xs">
                <span className="text-[var(--text-muted)]">Từ khóa nhắn tư vấn nhanh:</span>
                <button
                  type="button"
                  onClick={() => handleCopyKeyword(program.enrollment.keyword!)}
                  className="pill-highlight inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono-tech font-bold"
                >
                  <span>{program.enrollment.keyword}</span>
                  {copiedKeyword ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Sao chép</span>
                    </>
                  )}
                </button>
              </div>
            )}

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
                className="btn-cta flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold"
              >
                <span>Mở {program.enrollment.websiteLabel}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

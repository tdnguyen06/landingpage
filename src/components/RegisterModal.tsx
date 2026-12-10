import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Laptop,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { ProgramData } from '../types/program';
import { UnavailableBadge } from './UnavailableBadge';

interface RegisterModalProps {
  programs: ProgramData[];
  selectedProgramId: string;
  unavailableLabel: string;
  onSelectProgram: (id: string) => void;
  onClose: () => void;
}

interface SubmittedLead {
  fullName: string;
  phone: string;
  programId: string;
  learningFormat: string;
}

export function RegisterModal({
  programs,
  selectedProgramId,
  unavailableLabel,
  onSelectProgram,
  onClose,
}: RegisterModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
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

  const current = programs.find((p) => p.id === selectedProgramId) ?? programs[0];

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
      programId: current.id,
      learningFormat: current.learningFormat,
    });
  }

  function handleCopyKeyword(keyword: string) {
    navigator.clipboard?.writeText(keyword);
    setCopiedKeyword(true);
    setTimeout(() => setCopiedKeyword(false), 1800);
  }

  function handleReset() {
    setSubmitted(null);
    setErrorMsg(null);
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
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-emerald-500/25 bg-[var(--bg-surface)] p-6 shadow-[0_28px_80px_-15px_rgba(0,0,0,0.75)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Pills + Close Button (matching reference screenshot) */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-300">
              <Users className="h-3.5 w-3.5" />
              <span>{current.classSize}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <Laptop className="h-3.5 w-3.5" />
              <span>{current.learningFormat}</span>
            </span>
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)]">
              <Clock className="h-3 w-3 text-emerald-500" />
              <span>{current.duration}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition hover:border-emerald-400/50 hover:text-[var(--text-primary)]"
            aria-label="Đóng cửa sổ giữ chỗ"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Heading */}
        <div className="mt-4 border-b border-[var(--border-subtle)] pb-4">
          <h3
            id="register-modal-title"
            className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
          >
            Giữ chỗ lớp khai giảng
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 sm:text-sm">
            <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              {current.classSize} • Hình thức học {current.learningFormat}
            </span>
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="lead-full-name"
                className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Họ và tên <span className="text-amber-500">*</span>
              </label>
              <input
                id="lead-full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ví dụ: Nguyễn Văn An"
                className="mt-1.5 w-full rounded-xl border border-emerald-500/25 bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="lead-phone"
                className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Số điện thoại / Zalo <span className="text-amber-500">*</span>
              </label>
              <input
                id="lead-phone"
                type="tel"
                inputMode="numeric"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xxxxxxxx (10 chữ số)"
                className="mt-1.5 w-full rounded-xl border border-emerald-500/25 bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="lead-program"
                className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Chương trình quan tâm nhất
              </label>
              <select
                id="lead-program"
                value={current.id}
                onChange={(e) => {
                  setErrorMsg(null);
                  onSelectProgram(e.target.value);
                }}
                className="mt-1.5 w-full cursor-pointer rounded-xl border border-emerald-500/25 bg-[var(--bg-elevated)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] focus:border-amber-400 focus:outline-none"
              >
                {programs.map((program) => (
                  <option key={program.id} value={program.id}>
                    {program.name} ({program.duration})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Hình thức học
              </div>
              <div className="mt-1.5 flex items-center justify-between rounded-xl border border-amber-400/70 bg-amber-400/10 px-4 py-3 text-sm font-bold text-amber-700 dark:text-amber-300">
                <div className="flex items-center gap-2">
                  <Laptop className="h-4 w-4" />
                  <span>{current.learningFormat} (Trực tuyến 100%)</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-emerald-950">
                  <Check className="h-3 w-3" />
                  Đã chọn
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                Hiện tại cả 3 khóa học chỉ triển khai đào tạo theo hình thức Online.
              </p>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-400">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="btn-gold flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold"
            >
              <span>Giữ chỗ lớp khai giảng</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="text-center text-[11px] text-[var(--text-muted)]">
              Thông tin của bạn được bảo mật. Không spam, chỉ tư vấn đúng nhu cầu học.
            </p>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4">
              <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-600 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
                <span>Đã ghi nhận thông tin giữ chỗ</span>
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
                  <dt className="text-[var(--text-muted)]">Chương trình:</dt>
                  <dd className="font-bold text-amber-600 dark:text-amber-300 text-right">
                    {current.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">Hình thức học:</dt>
                  <dd className="font-bold text-[var(--text-primary)]">
                    {submitted.learningFormat}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="surface-elevated rounded-2xl p-4 space-y-3 text-xs">
              <div className="font-bold text-[var(--text-primary)]">
                Bước xác nhận trực tiếp với AI5 / MMO5A:
              </div>
              <p className="leading-relaxed text-[var(--text-secondary)]">
                {current.enrollment.instruction}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
                <span className="text-[var(--text-muted)]">Từ khóa đăng ký:</span>
                {current.enrollment.keyword ? (
                  <button
                    type="button"
                    onClick={() => handleCopyKeyword(current.enrollment.keyword!)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-amber-400/20 px-3 py-1.5 font-mono-tech font-bold text-amber-700 dark:text-amber-300"
                  >
                    <span>{current.enrollment.keyword}</span>
                    {copiedKeyword ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                ) : (
                  <UnavailableBadge label={unavailableLabel} compact />
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <a
                href={current.enrollment.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold"
              >
                <span>Xác nhận tại {current.enrollment.websiteLabel}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-xs font-bold text-[var(--text-primary)]"
              >
                Đăng ký lại
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

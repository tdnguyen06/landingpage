import { AlertCircle } from 'lucide-react';

interface UnavailableBadgeProps {
  label?: string;
  compact?: boolean;
}

export function UnavailableBadge({ label = 'Chưa công bố', compact = false }: UnavailableBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-100/80 dark:bg-emerald-950/60 text-[var(--text-muted)] ${
        compact ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs font-medium'
      }`}
      title="Thông tin chưa được cung cấp trong tài liệu chính thức"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0 opacity-75" />
      <span>{label}</span>
    </span>
  );
}

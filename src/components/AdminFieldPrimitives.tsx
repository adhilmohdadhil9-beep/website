import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import type { ReactNode } from 'react';

interface AdminFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  type?: 'text' | 'url' | 'email';
}

export function AdminInput({
  label,
  value,
  onChange,
  placeholder,
  hint,
  type = 'text',
}: AdminFieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-white/75">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[42px] w-full rounded-sm border border-white/12 bg-pure-black/85 px-3.5 py-2 text-sm text-white placeholder:text-white/30 transition-colors focus:border-emerald-brand focus:outline-none"
      />
      {hint && <span className="mt-1 block text-[11px] text-white/45">{hint}</span>}
    </label>
  );
}

interface AdminNumberProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  step?: string;
}

export function AdminNumberInput({
  label,
  value,
  onChange,
  step = 'any',
}: AdminNumberProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-white/75">{label}</span>
      <input
        type="number"
        step={step}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          onChange(Number.isFinite(parsed) ? parsed : 0);
        }}
        className="min-h-[42px] w-full rounded-sm border border-white/12 bg-pure-black/85 px-3.5 py-2 text-sm text-white tabular-nums transition-colors focus:border-emerald-brand focus:outline-none"
      />
    </label>
  );
}

interface AdminTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  hint?: string;
}

export function AdminTextarea({
  label,
  value,
  onChange,
  rows = 3,
  hint,
}: AdminTextareaProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-white/75">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full resize-y rounded-sm border border-white/12 bg-pure-black/85 px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-white/30 transition-colors focus:border-emerald-brand focus:outline-none"
      />
      {hint && <span className="mt-1 block text-[11px] text-white/45">{hint}</span>}
    </label>
  );
}

interface AdminSelectProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}

export function AdminSelect({ label, value, options, onChange }: AdminSelectProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-white/75">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[42px] w-full rounded-sm border border-white/12 bg-pure-black/90 px-3.5 py-2 text-sm text-white transition-colors focus:border-emerald-brand focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-obsidian text-white">
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

interface AdminPanelCardProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function AdminPanelCard({ title, subtitle, actions, children }: AdminPanelCardProps) {
  return (
    <div className="rounded-sm border border-white/10 bg-obsidian/90 p-5 md:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-white/8 pb-4">
        <div>
          <h3 className="font-display text-base font-semibold text-white">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-white/50">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

interface ItemToolbarProps {
  index: number;
  total: number;
  itemLabel: string;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
}

export function AdminItemToolbar({
  index,
  total,
  itemLabel,
  onMoveUp,
  onMoveDown,
  onDelete,
}: ItemToolbarProps) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={onMoveUp}
        disabled={index === 0}
        aria-label={`Move ${itemLabel} up`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/12 text-white/70 transition-colors hover:border-emerald-brand hover:text-emerald-brand disabled:opacity-30 disabled:hover:border-white/12 disabled:hover:text-white/70"
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onMoveDown}
        disabled={index === total - 1}
        aria-label={`Move ${itemLabel} down`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/12 text-white/70 transition-colors hover:border-emerald-brand hover:text-emerald-brand disabled:opacity-30 disabled:hover:border-white/12 disabled:hover:text-white/70"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onDelete}
        aria-label={`Delete ${itemLabel}`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-rose-400/25 text-rose-300/80 transition-colors hover:border-rose-400 hover:bg-rose-500/15 hover:text-rose-200"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

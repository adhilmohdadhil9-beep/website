import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export function DetailModal({ open, onClose, eyebrow, title, children }: DetailModalProps) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-pure-black/82 backdrop-blur-md"
      />

      {/* Modal surface */}
      <div className="animate-modal-enter relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-emerald-brand/35 bg-obsidian shadow-2xl shadow-emerald-brand/15">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-obsidian/95 px-6 py-5 backdrop-blur-md md:px-8">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-emerald-brand">{eyebrow}</p>
            <h3
              id="detail-modal-title"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-white"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-pure-black/60 text-white/80 transition-colors hover:border-emerald-brand/60 hover:text-emerald-brand"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-6 md:px-8 md:py-7">{children}</div>
      </div>
    </div>
  );
}

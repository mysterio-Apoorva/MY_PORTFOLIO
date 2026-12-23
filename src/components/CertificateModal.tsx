import { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolio';

interface CertificateModalProps {
  selectedIndex: number | null;
  onSelect: (idx: number) => void;
  onClose: () => void;
}

export default function CertificateModal({
  selectedIndex,
  onSelect,
  onClose,
}: CertificateModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || selectedIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = prev;
    };
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    for (const d of [-1, 1]) {
      const img = new Image();
      img.decoding = 'async';
      img.src = CERTIFICATES[(selectedIndex + d + CERTIFICATES.length) % CERTIFICATES.length].image;
    }
  }, [selectedIndex]);

  const cert = selectedIndex === null ? null : CERTIFICATES[selectedIndex];
  const step = (delta: number) => {
    if (selectedIndex === null) return;
    onSelect((selectedIndex + delta + CERTIFICATES.length) % CERTIFICATES.length);
  };

  return (
    <dialog
      ref={ref}
      className="cert-dialog"
      aria-labelledby="cert-viewer-title"
      aria-describedby="cert-viewer-desc"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          step(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          step(-1);
        }
      }}
    >
      {cert && selectedIndex !== null && (
        <div
          className="flex max-h-[calc(100dvh-24px)] w-full max-w-[1040px] flex-col gap-3 overflow-y-auto rounded-[22px] border p-4 shadow-[0_32px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:grid sm:h-[min(830px,100dvh-40px)] sm:grid-rows-[44px_minmax(0,1fr)_auto] sm:gap-4 sm:overflow-hidden sm:rounded-[28px] sm:p-5"
          style={{
            borderColor: `${cert.accent}88`,
            background: `radial-gradient(ellipse at 0 0, ${cert.accent}24, transparent 60%), linear-gradient(135deg, #1b1517, #0e0c0e 65%)`,
          }}
        >
          <header className="flex shrink-0 items-center justify-between gap-3">
            <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#f2d06b] sm:text-xs">
              {String(selectedIndex + 1).padStart(2, '0')} / {CERTIFICATES.length} · {cert.dateNote}
            </span>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close certificate"
              autoFocus
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 sm:h-10 sm:w-10"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
          </header>

          <div className="grid min-h-[200px] place-items-center overflow-hidden rounded-xl bg-[#f8f6f2] p-1.5 sm:min-h-0 sm:rounded-2xl sm:bg-[#0a0a0c]/70 sm:p-2">
            <img
              src={cert.image}
              alt={cert.title}
              decoding="async"
              className="max-h-[46dvh] w-full object-contain sm:max-h-full sm:w-auto sm:rounded-xl"
            />
          </div>

          <footer className="flex shrink-0 flex-col gap-3 sm:grid sm:grid-cols-[44px_minmax(0,1fr)_44px] sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous certificate"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-[#d4af37] sm:flex"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="min-w-0 text-left sm:text-center" aria-live="polite">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#f2d06b] sm:text-[11px]">
                {cert.issuer}
              </p>
              <h2 id="cert-viewer-title" className="mt-0.5 text-base font-semibold leading-snug text-white sm:text-lg">
                {cert.title}
              </h2>
              <p id="cert-viewer-desc" className="mx-auto mt-1 max-w-2xl text-xs leading-relaxed text-[#cfc8c0] sm:text-sm">
                {cert.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next certificate"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-[#d4af37] sm:flex"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Mobile bottom navigation bar — spacious & thumb-friendly */}
            <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3 sm:col-span-3 sm:justify-center sm:border-t-0 sm:pt-0">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous certificate"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white sm:hidden"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              {cert.verifyUrl ? (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#d4af37] px-4 text-xs font-bold uppercase tracking-[0.08em] text-[#0a0a0c] sm:flex-none"
                >
                  Verify Link <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#b5ada4] sm:hidden">
                  Swipe arrows to browse
                </span>
              )}
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next certificate"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white sm:hidden"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </footer>
        </div>
      )}
    </dialog>
  );
}

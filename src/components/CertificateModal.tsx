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
          className="grid h-[min(830px,100dvh-40px)] w-[min(1080px,100%)] grid-rows-[44px_minmax(0,1fr)_auto] gap-4 overflow-hidden rounded-[28px] border p-5 shadow-[0_32px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          style={{
            borderColor: `${cert.accent}88`,
            background: `radial-gradient(ellipse at 0 0, ${cert.accent}24, transparent 60%), linear-gradient(135deg, #1b1517, #0e0c0e 65%)`,
          }}
        >
          <header className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#f2d06b]">
              Certificate {String(selectedIndex + 1).padStart(2, '0')} / {CERTIFICATES.length} · {cert.dateNote}
            </span>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close certificate"
              autoFocus
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          <div className="grid min-h-0 place-items-center overflow-hidden rounded-2xl bg-[#0a0a0c]/70 p-2">
            <img
              src={cert.image}
              alt={cert.title}
              decoding="async"
              className="max-h-full max-w-full rounded-xl object-contain"
            />
          </div>

          <footer className="grid grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-4">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous certificate"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-[#d4af37]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="text-center" aria-live="polite">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2d06b]">
                {cert.issuer}
              </p>
              <h2 id="cert-viewer-title" className="mt-0.5 text-base font-semibold text-white sm:text-lg">
                {cert.title}
              </h2>
              <p id="cert-viewer-desc" className="mx-auto mt-1 max-w-2xl text-xs leading-relaxed text-[#cfc8c0] sm:text-sm">
                {cert.description}
              </p>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#d4af37] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0a0a0c] hover:brightness-105"
                >
                  Verify Official Link <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next certificate"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-[#d4af37]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}

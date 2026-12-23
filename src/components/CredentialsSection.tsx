import { lazy, Suspense, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES } from '../data/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

const CertificateModal = lazy(() => import('./CertificateModal'));

function CertRow({
  items,
  rowNum,
  onOpen,
}: {
  items: typeof CERTIFICATES;
  rowNum: number;
  onOpen: (idx: number, btn: HTMLButtonElement) => void;
}) {
  const viewRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: number) => {
    viewRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div className="relative mb-2 md:mb-3" role="region" aria-roledescription="carousel" aria-label={`Certificates row ${rowNum}`}>
      <div className="mb-1 hidden items-center justify-between px-6 md:flex md:px-10">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label={`Scroll certificates row ${rowNum} left`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#e8e3dc] transition hover:border-[#d4af37] hover:text-[#f2d06b]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label={`Scroll certificates row ${rowNum} right`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#e8e3dc] transition hover:border-[#d4af37] hover:text-[#f2d06b]"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div ref={viewRef} className="cert-viewport snap-x snap-mandatory px-5 md:px-10">
        <div className="flex w-max gap-2.5 py-1.5 md:gap-3 md:py-2">
          {items.map((cert) => {
            const globalIdx = CERTIFICATES.indexOf(cert);
            return (
              <button
                key={cert.id}
                type="button"
                aria-label={`View ${cert.title}`}
                aria-haspopup="dialog"
                onClick={(e) => onOpen(globalIdx, e.currentTarget)}
                style={{ '--cert-accent': cert.accent } as React.CSSProperties}
                className="cert-tile group relative snap-start"
              >
                <img src={cert.image} alt={cert.title} loading="lazy" decoding="async" />
                {cert.badge && (
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0a0a0c]/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-[#f2d06b] ring-1 ring-[#d4af37]/60 md:left-3 md:top-3 md:px-2.5 md:text-[10px]">
                    {cert.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CredentialsSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const half = Math.ceil(CERTIFICATES.length / 2);

  const openCert = (idx: number, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setSelected(idx);
  };

  return (
    <section
      id="certificates"
      aria-label="Certificates and achievements"
      className="relative isolate overflow-x-clip py-14 md:py-32"
    >
      <CircuitBackdrop opacity={0.32} />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#b5ada4] md:mb-6 md:px-10 md:text-[11px] md:tracking-[0.14em]">
        <span>Always learning. Always building.</span>
        <span className="text-[#f2d06b]">10 Certificates · Swipe →</span>
      </div>

      <CertRow items={CERTIFICATES.slice(0, half)} rowNum={1} onOpen={openCert} />
      <CertRow items={CERTIFICATES.slice(half)} rowNum={2} onOpen={openCert} />

      {/* Podium Highlights: sleek 2x2 compact grid on mobile, 4-col on desktop */}
      <div className="mx-auto mt-8 max-w-[1380px] px-5 md:mt-14 md:px-10">
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a) => (
            <article
              key={a.title}
              className="rounded-2xl border p-3.5 md:p-5"
              style={{
                borderColor: `${a.accent}50`,
                background: `radial-gradient(ellipse at 0 0, ${a.accent}18, transparent 60%), #121012`,
              }}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.08em] md:text-[10px] md:tracking-[0.12em]" style={{ color: a.accent }}>
                  {a.badge}
                </span>
                <Trophy className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" style={{ color: a.accent }} aria-hidden="true" />
              </div>
              <h3 className="mt-2 text-sm font-semibold leading-snug text-white md:mt-3 md:text-lg">{a.title}</h3>
              <p className="mt-1 hidden text-xs leading-relaxed text-[#c7c0b8] sm:block">{a.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <Suspense fallback={null}>
        {selected !== null && (
          <CertificateModal
            selectedIndex={selected}
            onSelect={setSelected}
            onClose={() => {
              setSelected(null);
              triggerRef.current?.focus({ preventScroll: true });
            }}
          />
        )}
      </Suspense>
    </section>
  );
}

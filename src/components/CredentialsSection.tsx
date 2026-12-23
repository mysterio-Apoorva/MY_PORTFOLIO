import { lazy, Suspense, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES } from '../data/portfolio';
import { CircuitBackdrop } from './CircuitBackdrop';

const CertificateModal = lazy(() => import('./CertificateModal'));

function CertRow({
  items,
  rowNum,
  onOpen,
  className = '',
}: {
  items: typeof CERTIFICATES;
  rowNum: number;
  onOpen: (idx: number, btn: HTMLButtonElement) => void;
  className?: string;
}) {
  const viewRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: number) => {
    viewRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div
      className={`relative mb-2 w-full min-w-0 md:mb-3 ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={`Certificates row ${rowNum}`}
    >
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

      <div ref={viewRef} className="cert-viewport w-full snap-x snap-mandatory scroll-px-5 px-5 md:scroll-px-10 md:px-10">
        <div className="flex w-max gap-3 py-1.5 pr-5 md:py-2 md:pr-10">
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
                className="cert-tile group relative shrink-0 snap-start"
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
  const [mobileIdx, setMobileIdx] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const half = Math.ceil(CERTIFICATES.length / 2);

  const openCert = (idx: number, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setSelected(idx);
  };

  const goMobileCert = (index: number) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(CERTIFICATES.length - 1, index));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <section
      id="certificates"
      aria-label="Certificates and achievements"
      className="relative isolate w-full overflow-x-clip py-14 md:py-32"
    >
      <CircuitBackdrop opacity={0.32} />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#b5ada4] md:mb-6 md:px-10 md:text-[11px] md:tracking-[0.14em]">
        <span>Always learning. Always building.</span>
        <span className="text-[#f2d06b]">10 Certificates / 2025—26</span>
      </div>

      {/* MOBILE: Clean single-card full-width snap carousel (never cuts left/right!) */}
      <div className="w-full px-5 md:hidden">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#f2d06b]" aria-live="polite">
            {String(mobileIdx + 1).padStart(2, '0')} / {CERTIFICATES.length} · Tap to zoom
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goMobileCert(mobileIdx - 1)}
              disabled={mobileIdx === 0}
              aria-label="Previous certificate"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goMobileCert(mobileIdx + 1)}
              disabled={mobileIdx === CERTIFICATES.length - 1}
              aria-label="Next certificate"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={mobileTrackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (el.clientWidth <= 0) return;
            const i = Math.round(el.scrollLeft / el.clientWidth);
            setMobileIdx(Math.max(0, Math.min(CERTIFICATES.length - 1, i)));
          }}
          className="cert-viewport flex w-full snap-x snap-mandatory scroll-px-0"
        >
          {CERTIFICATES.map((cert, idx) => (
            <div key={`mc-${cert.id}`} className="w-full shrink-0 snap-center px-0.5">
              <button
                type="button"
                onClick={(e) => openCert(idx, e.currentTarget)}
                aria-label={`View ${cert.title}`}
                aria-haspopup="dialog"
                className="flex w-full flex-col overflow-hidden rounded-2xl border p-2.5 text-left"
                style={{
                  borderColor: `${cert.accent}70`,
                  background: `radial-gradient(ellipse at 0 0, ${cert.accent}1a, transparent 60%), #141114`,
                }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f8f6f2] p-1">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                  {cert.badge && (
                    <span className="absolute left-2 top-2 rounded-full bg-[#0a0a0c]/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-[#f2d06b] ring-1 ring-[#d4af37]/60">
                      {cert.badge}
                    </span>
                  )}
                </div>
                <div className="mt-2.5 min-w-0 px-0.5">
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.1em]" style={{ color: cert.accent }}>
                    {cert.issuer}
                  </p>
                  <h3 className="mt-0.5 truncate text-sm font-semibold text-white">{cert.title}</h3>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {CERTIFICATES.map((cert, i) => (
            <button
              key={`dot-${cert.id}`}
              type="button"
              onClick={() => goMobileCert(i)}
              aria-label={`Show certificate ${i + 1}`}
              className="flex h-5 items-center px-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  mobileIdx === i ? 'w-4 bg-[#d4af37]' : 'w-1.5 bg-white/30'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* DESKTOP: Signature 2-row horizontal marquee */}
      <div className="hidden md:block">
        <CertRow items={CERTIFICATES.slice(0, half)} rowNum={1} onOpen={openCert} />
        <CertRow items={CERTIFICATES.slice(half)} rowNum={2} onOpen={openCert} />
      </div>

      {/* Podium Highlights: clean stacked compact rows on phone, 4-col on desktop */}
      <div className="mx-auto mt-8 w-full max-w-[1380px] px-5 md:mt-14 md:px-10">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a) => (
            <article
              key={a.title}
              className="flex items-start gap-3 rounded-2xl border p-3.5 md:block md:p-5"
              style={{
                borderColor: `${a.accent}50`,
                background: `radial-gradient(ellipse at 0 0, ${a.accent}18, transparent 60%), #121012`,
              }}
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl md:hidden"
                style={{ backgroundColor: `${a.accent}20`, color: a.accent }}
                aria-hidden="true"
              >
                <Trophy className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em]" style={{ color: a.accent }}>
                    {a.badge}
                  </span>
                  <Trophy className="hidden h-4 w-4 shrink-0 md:block" style={{ color: a.accent }} aria-hidden="true" />
                </div>
                <h3 className="mt-0.5 text-sm font-semibold leading-snug text-white md:mt-3 md:text-lg">{a.title}</h3>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#c7c0b8] md:mt-1.5 md:text-xs">{a.detail}</p>
              </div>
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
